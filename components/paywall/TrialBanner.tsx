"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { X, Zap } from "lucide-react"
import { useState } from "react"

interface BannerUser {
  plan: string
  trialEndsAt: Date | null
  stripeCurrentPeriodEnd: Date | null
}

function isTrialActiveFn(user: BannerUser): boolean {
  return user.plan === "TRIAL" && !!user.trialEndsAt && user.trialEndsAt > new Date()
}

function daysLeftFn(user: BannerUser): number {
  if (!user.trialEndsAt) return 0
  const diff = user.trialEndsAt.getTime() - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

export function TrialBanner({ user }: { user: BannerUser }) {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null
  if (!isTrialActiveFn(user)) return null

  const daysLeft = daysLeftFn(user)

  if (daysLeft > 10) return null

  return (
    <div className="bg-primary text-primary-foreground px-4 py-2.5 flex items-center gap-3 text-sm">
      <Zap className="w-4 h-4 flex-shrink-0" />
      <span className="flex-1 min-w-0">
        <strong>Seu trial termina em {daysLeft} dia{daysLeft !== 1 ? "s" : ""}.</strong>{" "}
        Assine o PRO para não perder o acesso ilimitado.
      </span>
      <Link href="/settings/billing">
        <Button
          size="sm"
          className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-xs h-7"
        >
          Assinar PRO
        </Button>
      </Link>
      <button
        onClick={() => setDismissed(true)}
        className="text-primary-foreground/70 hover:text-primary-foreground transition-colors flex-shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
