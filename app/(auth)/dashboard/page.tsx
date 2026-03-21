import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Package, Truck, Star, Plus, ArrowRight, BarChart3 } from "lucide-react"
import { hasAccess, daysLeftInTrial } from "@/lib/subscription"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.email) redirect("/login")

  const user = await db.user.findUnique({
    where: { email: session.user.email },
    include: {
      mudancas: {
        orderBy: { createdAt: "desc" },
        take: 5,
        include: {
          cotacoes: true,
        },
      },
    },
  })

  if (!user) redirect("/login")

  const totalMudancas = user.mudancas.length
  const mudancasAtivas = user.mudancas.filter((m) =>
    ["RASCUNHO", "AGUARDANDO_COTACAO", "COTADO", "CONFIRMADO"].includes(m.status)
  ).length
  const totalCotacoes = user.mudancas.reduce((acc, m) => acc + m.cotacoes.length, 0)
  const daysLeft = daysLeftInTrial(user)
  const userHasAccess = hasAccess(user)

  const statusLabel: Record<string, string> = {
    RASCUNHO: "Rascunho",
    AGUARDANDO_COTACAO: "Aguardando cotação",
    COTADO: "Cotado",
    CONFIRMADO: "Confirmado",
    CONCLUIDO: "Concluído",
    CANCELADO: "Cancelado",
  }

  const statusColor: Record<string, string> = {
    RASCUNHO: "bg-muted text-muted-foreground",
    AGUARDANDO_COTACAO: "bg-primary/10 text-primary",
    COTADO: "bg-accent/20 text-accent-foreground",
    CONFIRMADO: "bg-green-100 text-green-700",
    CONCLUIDO: "bg-green-100 text-green-700",
    CANCELADO: "bg-destructive/10 text-destructive",
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground">
            Olá, {user.name?.split(" ")[0] || "usuário"}! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            {userHasAccess
              ? user.plan === "TRIAL"
                ? `Seu trial termina em ${daysLeft} dias`
                : "Plano PRO ativo"
              : "Plano FREE ativo"}
          </p>
        </div>
        <Link href="/mudancas/nova">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Nova Mudança
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total de Mudanças</p>
                <p className="text-3xl font-extrabold text-foreground mt-1">{totalMudancas}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Truck className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Mudanças Ativas</p>
                <p className="text-3xl font-extrabold text-foreground mt-1">{mudancasAtivas}</p>
              </div>
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-accent-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Cotações Recebidas</p>
                <p className="text-3xl font-extrabold text-foreground mt-1">{totalCotacoes}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Moves */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-lg">Mudanças Recentes</CardTitle>
          <Link href="/mudancas">
            <Button variant="ghost" size="sm" className="text-primary">
              Ver todas
              <ArrowRight className="ml-1 w-4 h-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          {user.mudancas.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Nenhuma mudança ainda</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Crie sua primeira mudança e comece a organizar com o canvas interativo.
              </p>
              <Link href="/mudancas/nova">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Criar primeira mudança
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {user.mudancas.map((mudanca) => (
                <Link key={mudanca.id} href={`/mudancas/${mudanca.id}`}>
                  <div className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Truck className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">
                        {mudanca.endereco_origem} → {mudanca.endereco_destino}
                      </p>
                      <p className="text-muted-foreground text-xs mt-0.5">
                        {mudanca.cotacoes.length} cotação(ões) · {new Date(mudanca.createdAt).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                    <Badge className={`text-xs ${statusColor[mudanca.status]}`}>
                      {statusLabel[mudanca.status]}
                    </Badge>
                    <ArrowRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link href="/mudancas/nova">
          <Card className="border-border hover:border-primary/30 hover:shadow-md transition-all cursor-pointer group">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Plus className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">Nova Mudança</p>
                <p className="text-muted-foreground text-xs">Planejar uma mudança</p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/mudancas">
          <Card className="border-border hover:border-primary/30 hover:shadow-md transition-all cursor-pointer group">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                <Package className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <p className="font-semibold text-sm">Minhas Mudanças</p>
                <p className="text-muted-foreground text-xs">Ver todas as mudanças</p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/settings/billing">
          <Card className="border-border hover:border-primary/30 hover:shadow-md transition-all cursor-pointer group">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">Assinar PRO</p>
                <p className="text-muted-foreground text-xs">Recursos ilimitados</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}
