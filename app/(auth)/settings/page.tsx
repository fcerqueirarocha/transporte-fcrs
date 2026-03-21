import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { User, CreditCard, Shield } from "lucide-react"

export default async function SettingsPage() {
  const session = await auth()
  if (!session?.user?.email) redirect("/login")

  const user = await db.user.findUnique({
    where: { email: session.user.email },
  })

  if (!user) redirect("/login")

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-foreground">Configurações</h1>
        <p className="text-muted-foreground mt-1">Gerencie sua conta e preferências</p>
      </div>

      {/* Profile */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center gap-2 pb-3">
          <User className="w-5 h-5 text-primary" />
          <CardTitle className="text-base">Perfil</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src={user.image || undefined} alt={user.name || ""} />
              <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                {user.name?.charAt(0).toUpperCase() || user.email.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-lg">{user.name || "Usuário"}</p>
              <p className="text-muted-foreground text-sm">{user.email}</p>
              <div className="mt-1">
                <Badge
                  className={
                    user.plan === "PRO"
                      ? "bg-primary text-primary-foreground"
                      : user.plan === "TRIAL"
                      ? "bg-accent/20 text-accent-foreground border-accent/30"
                      : "bg-muted text-muted-foreground"
                  }
                >
                  {user.plan}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Billing */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center gap-2 pb-3">
          <CreditCard className="w-5 h-5 text-primary" />
          <CardTitle className="text-base">Assinatura</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Plano atual: <span className="text-primary font-bold">{user.plan}</span></p>
                {user.plan === "TRIAL" && user.trialEndsAt && (
                  <p className="text-muted-foreground text-sm">
                    Trial termina em {new Date(user.trialEndsAt).toLocaleDateString("pt-BR")}
                  </p>
                )}
                {user.plan === "PRO" && user.stripeCurrentPeriodEnd && (
                  <p className="text-muted-foreground text-sm">
                    Renova em {new Date(user.stripeCurrentPeriodEnd).toLocaleDateString("pt-BR")}
                  </p>
                )}
              </div>
              <Link href="/settings/billing">
                <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Gerenciar
                </Button>
              </Link>
            </div>

            {user.plan !== "PRO" && (
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                <p className="text-sm font-medium text-foreground mb-1">Upgrade para PRO</p>
                <p className="text-muted-foreground text-xs mb-3">
                  Acesso ilimitado a todos os recursos por apenas R$ 29,90/mês
                </p>
                <Link href="/settings/billing">
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Assinar PRO
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center gap-2 pb-3">
          <Shield className="w-5 h-5 text-primary" />
          <CardTitle className="text-base">Segurança</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-border">
              <div>
                <p className="text-sm font-medium">Login com Google</p>
                <p className="text-xs text-muted-foreground">Conta vinculada</p>
              </div>
              <Badge variant="secondary" className="text-xs">Ativo</Badge>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium">Conta criada em</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(user.createdAt).toLocaleDateString("pt-BR")}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
