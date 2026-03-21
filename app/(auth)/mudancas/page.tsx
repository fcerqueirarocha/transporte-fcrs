import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Truck, Plus, ArrowRight, Calendar, MapPin } from "lucide-react"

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

export default async function MudancasPage() {
  const session = await auth()
  if (!session?.user?.email) redirect("/login")

  const user = await db.user.findUnique({
    where: { email: session.user.email },
    include: {
      mudancas: {
        orderBy: { createdAt: "desc" },
        include: {
          cotacoes: {
            include: { transportadora: true },
          },
        },
      },
    },
  })

  if (!user) redirect("/login")

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground">Minhas Mudanças</h1>
          <p className="text-muted-foreground mt-1">
            {user.mudancas.length} mudança(s) registrada(s)
          </p>
        </div>
        <Link href="/mudancas/nova">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Nova Mudança
          </Button>
        </Link>
      </div>

      {/* List */}
      {user.mudancas.length === 0 ? (
        <Card className="border-border">
          <CardContent className="py-16 text-center">
            <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Truck className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Nenhuma mudança ainda</h3>
            <p className="text-muted-foreground text-sm mb-6 max-w-sm mx-auto">
              Crie sua primeira mudança e comece a organizar com o canvas interativo de carga.
            </p>
            <Link href="/mudancas/nova">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                Criar primeira mudança
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {user.mudancas.map((mudanca) => {
            const itens = mudanca.itens as Array<{ item_id: string; quantidade: number }>
            const totalItens = itens.reduce((sum, i) => sum + (i.quantidade || 1), 0)
            const melhorCotacao = mudanca.cotacoes.sort(
              (a, b) => a.preco_centavos - b.preco_centavos
            )[0]

            return (
              <Card key={mudanca.id} className="border-border hover:border-primary/30 hover:shadow-md transition-all">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Truck className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-sm font-medium">
                            <MapPin className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                            <span className="truncate">{mudanca.endereco_origem}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-0.5">
                            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                            <span className="truncate">{mudanca.endereco_destino}</span>
                          </div>
                        </div>
                        <Badge className={`text-xs flex-shrink-0 ${statusColor[mudanca.status]}`}>
                          {statusLabel[mudanca.status]}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                        {mudanca.data_desejada && (
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{new Date(mudanca.data_desejada).toLocaleDateString("pt-BR")}</span>
                          </div>
                        )}
                        <span>{totalItens} item(s)</span>
                        <span>{mudanca.cotacoes.length} cotação(ões)</span>
                        {melhorCotacao && (
                          <span className="text-primary font-medium">
                            a partir de {(melhorCotacao.preco_centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                          </span>
                        )}
                      </div>
                    </div>
                    <Link href={`/mudancas/${mudanca.id}`} className="flex-shrink-0">
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
