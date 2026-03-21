import { auth } from "@/lib/auth"
import { redirect, notFound } from "next/navigation"
import { db } from "@/lib/db"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft, Layout, Star, MapPin, Calendar, Package, Truck, ChevronRight } from "lucide-react"
import { ITENS_CATALOGO, CAMINHOES_PADRAO } from "@/types"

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

export default async function MudancaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await auth()
  if (!session?.user?.email) redirect("/login")

  const { id } = await params

  const user = await db.user.findUnique({ where: { email: session.user.email } })
  if (!user) redirect("/login")

  const mudanca = await db.mudanca.findUnique({
    where: { id, userId: user.id },
    include: {
      cotacoes: {
        include: { transportadora: true },
        orderBy: { preco_centavos: "asc" },
      },
    },
  })

  if (!mudanca) notFound()

  const itens = mudanca.itens as Array<{ item_id: string; quantidade: number }>
  const caminhao = CAMINHOES_PADRAO.find((c) => c.id === mudanca.caminhao_id)

  const volumeTotal = itens.reduce((sum, i) => {
    const item = ITENS_CATALOGO.find((it) => it.id === i.item_id)
    return sum + (item?.volume_m3 || 0) * (i.quantidade || 1)
  }, 0)

  const pesoTotal = itens.reduce((sum, i) => {
    const item = ITENS_CATALOGO.find((it) => it.id === i.item_id)
    return sum + (item?.peso_kg || 0) * (i.quantidade || 1)
  }, 0)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/mudancas">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-extrabold text-foreground truncate">
              Detalhes da Mudança
            </h1>
            <Badge className={statusColor[mudanca.status]}>
              {statusLabel[mudanca.status]}
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm mt-0.5">
            Criada em {new Date(mudanca.createdAt).toLocaleDateString("pt-BR")}
          </p>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="border-border">
          <CardContent className="p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Origem</p>
                <p className="font-medium">{mudanca.endereco_origem}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Destino</p>
                <p className="font-medium">{mudanca.endereco_destino}</p>
              </div>
            </div>
            {mudanca.data_desejada && (
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Data desejada</p>
                  <p className="font-medium">
                    {new Date(mudanca.data_desejada).toLocaleDateString("pt-BR")}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-5 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-muted/50 rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-1">Itens</p>
                <p className="text-xl font-extrabold text-foreground">{itens.length}</p>
              </div>
              <div className="bg-muted/50 rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-1">Volume</p>
                <p className="text-xl font-extrabold text-foreground">{volumeTotal.toFixed(1)} m³</p>
              </div>
              <div className="bg-muted/50 rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-1">Peso Est.</p>
                <p className="text-xl font-extrabold text-foreground">{pesoTotal.toFixed(0)} kg</p>
              </div>
              <div className="bg-muted/50 rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-1">Caminhão</p>
                <p className="text-xl font-extrabold text-foreground">{caminhao?.nome || "—"}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      <div className="grid sm:grid-cols-2 gap-3">
        <Link href={`/mudancas/${mudanca.id}/canvas`}>
          <Card className="border-border hover:border-primary/30 hover:shadow-md transition-all cursor-pointer group">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Layout className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">Canvas de Carga</p>
                <p className="text-muted-foreground text-xs mt-0.5">
                  Monte e organize seus itens visualmente
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>

        <Link href={`/mudancas/${mudanca.id}/cotacoes`}>
          <Card className="border-border hover:border-primary/30 hover:shadow-md transition-all cursor-pointer group">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                <Star className="w-6 h-6 text-accent-foreground" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">Cotações</p>
                <p className="text-muted-foreground text-xs mt-0.5">
                  Compare {mudanca.cotacoes.length} cotação(ões) disponíveis
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Items List */}
      {itens.length > 0 && (
        <Card className="border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Package className="w-4 h-4 text-primary" />
              Itens da Mudança
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {itens.map((i) => {
                const item = ITENS_CATALOGO.find((it) => it.id === i.item_id)
                if (!item) return null
                return (
                  <div key={i.item_id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <span className="text-sm font-medium">{item.nome}</span>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{item.volume_m3.toFixed(2)} m³</span>
                      <span>{item.peso_kg} kg</span>
                      <Badge variant="secondary" className="text-xs">x{i.quantidade}</Badge>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Best Quote */}
      {mudanca.cotacoes.length > 0 && (
        <Card className="border-border bg-primary/5">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Melhor cotação</p>
                <p className="text-2xl font-extrabold text-primary">
                  {(mudanca.cotacoes[0].preco_centavos / 100).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </p>
                <p className="text-sm text-muted-foreground">
                  {mudanca.cotacoes[0].transportadora.nome}
                </p>
              </div>
              <Link href={`/mudancas/${mudanca.id}/cotacoes`}>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Ver todas cotações
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
