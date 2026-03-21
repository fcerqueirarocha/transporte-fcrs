"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, CreditCard, Loader2, Zap } from "lucide-react"
import { toast } from "sonner"

interface BillingUser {
  id: string
  name: string | null
  email: string
  plan: string
  trialEndsAt: Date | null
  stripeCurrentPeriodEnd: Date | null
  stripeCustomerId: string | null
  stripeSubscriptionId: string | null
}

export function BillingClient({ user }: { user: BillingUser }) {
  const [isLoadingCheckout, setIsLoadingCheckout] = useState(false)
  const [isLoadingPortal, setIsLoadingPortal] = useState(false)

  const handleUpgrade = async () => {
    try {
      setIsLoadingCheckout(true)
      const res = await fetch("/api/stripe/checkout", { method: "POST" })
      if (!res.ok) throw new Error("Erro ao criar sessão")
      const { url } = await res.json()
      window.location.href = url
    } catch {
      toast.error("Erro ao processar pagamento. Tente novamente.")
    } finally {
      setIsLoadingCheckout(false)
    }
  }

  const handleManageSubscription = async () => {
    try {
      setIsLoadingPortal(true)
      const res = await fetch("/api/stripe/portal", { method: "POST" })
      if (!res.ok) throw new Error("Erro ao abrir portal")
      const { url } = await res.json()
      window.location.href = url
    } catch {
      toast.error("Erro ao abrir portal de assinatura. Tente novamente.")
    } finally {
      setIsLoadingPortal(false)
    }
  }

  const isPro = user.plan === "PRO"
  const isTrial = user.plan === "TRIAL"

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-foreground">Assinatura</h1>
        <p className="text-muted-foreground mt-1">Gerencie seu plano e pagamentos</p>
      </div>

      {/* Current Plan */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center gap-2 pb-3">
          <CreditCard className="w-5 h-5 text-primary" />
          <CardTitle className="text-base">Plano Atual</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl font-extrabold">{user.plan}</span>
                <Badge
                  className={
                    isPro
                      ? "bg-primary text-primary-foreground"
                      : isTrial
                      ? "bg-accent/20 text-accent-foreground"
                      : "bg-muted text-muted-foreground"
                  }
                >
                  {isPro ? "Ativo" : isTrial ? "Trial" : "Gratuito"}
                </Badge>
              </div>
              {isTrial && user.trialEndsAt && (
                <p className="text-muted-foreground text-sm">
                  Trial termina em{" "}
                  <strong>{new Date(user.trialEndsAt).toLocaleDateString("pt-BR")}</strong>
                </p>
              )}
              {isPro && user.stripeCurrentPeriodEnd && (
                <p className="text-muted-foreground text-sm">
                  Próxima cobrança:{" "}
                  <strong>{new Date(user.stripeCurrentPeriodEnd).toLocaleDateString("pt-BR")}</strong>
                </p>
              )}
              {!isPro && !isTrial && (
                <p className="text-muted-foreground text-sm">
                  1 mudança ativa, 15 itens, 3 cotações/mudança
                </p>
              )}
            </div>
            {isPro && (
              <Button
                variant="outline"
                onClick={handleManageSubscription}
                disabled={isLoadingPortal}
              >
                {isLoadingPortal ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : null}
                Gerenciar
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Upgrade Card (shown if not PRO) */}
      {!isPro && (
        <Card className="border-primary shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              <CardTitle className="text-base">Assinar Plano PRO</CardTitle>
              <Badge className="ml-auto bg-accent/20 text-accent-foreground border-accent/30">
                R$ 29,90/mês
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 mb-5">
              {[
                "Mudanças ilimitadas",
                "Itens ilimitados no canvas",
                "Cotações ilimitadas",
                "Filtros avançados completos",
                "Catálogo completo 40+ itens",
                "Suporte prioritário",
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
              onClick={handleUpgrade}
              disabled={isLoadingCheckout}
            >
              {isLoadingCheckout ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Redirecionando...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  Assinar PRO agora
                </>
              )}
            </Button>
            <p className="text-center text-xs text-muted-foreground mt-3">
              Cancele quando quiser. Sem taxas ocultas.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Plan Comparison */}
      <Card className="border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Comparação de Planos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4 font-medium text-muted-foreground">Recurso</th>
                  <th className="text-center py-2 px-2 font-medium">FREE</th>
                  <th className="text-center py-2 px-2 font-medium text-primary">PRO</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  { feature: "Mudanças ativas", free: "1", pro: "Ilimitado" },
                  { feature: "Itens no canvas", free: "15", pro: "Ilimitado" },
                  { feature: "Cotações/mudança", free: "3", pro: "Ilimitado" },
                  { feature: "Filtros avançados", free: "Não", pro: "Sim" },
                  { feature: "Catálogo completo", free: "Parcial", pro: "40+ itens" },
                  { feature: "Suporte", free: "Básico", pro: "Prioritário" },
                ].map((row) => (
                  <tr key={row.feature}>
                    <td className="py-2.5 pr-4 text-muted-foreground">{row.feature}</td>
                    <td className="py-2.5 px-2 text-center text-muted-foreground">{row.free}</td>
                    <td className="py-2.5 px-2 text-center text-primary font-medium">{row.pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
