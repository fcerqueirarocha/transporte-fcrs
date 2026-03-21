"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Lock, Zap } from "lucide-react"

interface PaywallGateProps {
  feature: string
  description?: string
  children: React.ReactNode
  hasAccess: boolean
}

export function PaywallGate({
  feature,
  description,
  children,
  hasAccess,
}: PaywallGateProps) {
  if (hasAccess) {
    return <>{children}</>
  }

  return (
    <div className="relative">
      <div className="blur-sm pointer-events-none select-none">{children}</div>
      <div className="absolute inset-0 flex items-center justify-center">
        <Card className="border-primary shadow-xl max-w-sm w-full mx-4">
          <CardContent className="p-6 text-center">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Lock className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">{feature}</h3>
            {description && (
              <p className="text-muted-foreground text-sm mb-4">{description}</p>
            )}
            <p className="text-muted-foreground text-sm mb-5">
              Este recurso está disponível no plano PRO. Assine por apenas{" "}
              <strong className="text-foreground">R$ 29,90/mês</strong>.
            </p>
            <Link href="/settings/billing">
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                <Zap className="w-4 h-4 mr-2" />
                Assinar PRO
              </Button>
            </Link>
            <p className="text-xs text-muted-foreground mt-3">
              14 dias de trial grátis disponível
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
