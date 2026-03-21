import { NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { db } from "@/lib/db"
import Stripe from "stripe"

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get("stripe-signature")

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    console.error("Webhook signature verification failed", err)
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session
        const userId = session.metadata?.userId

        if (!userId || !session.customer || !session.subscription) break

        const subscriptionId = typeof session.subscription === "string"
          ? session.subscription
          : session.subscription.id

        const subscription = await stripe.subscriptions.retrieve(subscriptionId, {
          expand: ["latest_invoice"],
        })

        const latestInvoice = subscription.latest_invoice as Stripe.Invoice | null
        const periodEnd = latestInvoice?.period_end
          ? new Date(latestInvoice.period_end * 1000)
          : null

        await db.user.update({
          where: { id: userId },
          data: {
            stripeCustomerId: typeof session.customer === "string"
              ? session.customer
              : session.customer.id,
            stripeSubscriptionId: subscriptionId,
            stripePriceId: process.env.STRIPE_PRICE_ID_PRO,
            stripeCurrentPeriodEnd: periodEnd,
            plan: "PRO",
          },
        })
        break
      }

      case "invoice.payment_succeeded": {
        const invoice = event.data.object as Stripe.Invoice

        // Get subscription ID from the new API structure
        const subscriptionId = (invoice as any).parent?.subscription_details?.subscription
          || (invoice as any).subscription

        if (!subscriptionId) break

        const subscription = await stripe.subscriptions.retrieve(
          typeof subscriptionId === "string" ? subscriptionId : subscriptionId.id
        )

        await db.user.update({
          where: { stripeSubscriptionId: typeof subscriptionId === "string" ? subscriptionId : subscriptionId.id },
          data: {
            stripeCurrentPeriodEnd: new Date(invoice.period_end * 1000),
            plan: "PRO",
          },
        })
        break
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription

        await db.user.update({
          where: { stripeSubscriptionId: subscription.id },
          data: {
            plan: "FREE",
            stripeSubscriptionId: null,
            stripePriceId: null,
            stripeCurrentPeriodEnd: null,
          },
        })
        break
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription

        if (subscription.status === "active") {
          const latestInvoiceId = subscription.latest_invoice
          if (latestInvoiceId) {
            const invoice = await stripe.invoices.retrieve(
              typeof latestInvoiceId === "string" ? latestInvoiceId : latestInvoiceId.id
            )
            await db.user.update({
              where: { stripeSubscriptionId: subscription.id },
              data: {
                stripeCurrentPeriodEnd: new Date(invoice.period_end * 1000),
                plan: "PRO",
              },
            })
          }
        }
        break
      }
    }
  } catch (error) {
    console.error("Webhook handler error", error)
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 })
  }

  return NextResponse.json({ received: true })
}
