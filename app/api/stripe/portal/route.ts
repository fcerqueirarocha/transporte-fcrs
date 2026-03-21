import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { createCustomerPortalSession } from "@/lib/stripe"

export async function POST() {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await db.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user?.stripeCustomerId) {
      return NextResponse.json({ error: "No stripe customer" }, { status: 400 })
    }

    const portalSession = await createCustomerPortalSession(user.stripeCustomerId)
    return NextResponse.json({ url: portalSession.url })
  } catch (error) {
    console.error("Portal error", error)
    return NextResponse.json({ error: "Failed to create portal session" }, { status: 500 })
  }
}
