"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Shield, Calendar, Truck, CheckCircle } from "lucide-react"

interface CotacaoCardProps {
  cotacao: {
    id: string
    preco_centavos: number
    data_disponivel: string | Date
    seguro_incluso: boolean
    validade: string | Date
    transportadora: {
      nome: string
      logo_url?: string | null
      nota_media: number
      total_avaliacoes: number
      cidade: string
      tipos_caminhao: string[]
    }
  }
  isBest?: boolean
}

export function CotacaoCard({ cotacao, isBest }: CotacaoCardProps) {
  const preco = cotacao.preco_centavos / 100
  const dataDisponivel = new Date(cotacao.data_disponivel)
  const validade = new Date(cotacao.validade)

  return (
    <Card
      className={`border-2 transition-all hover:shadow-md ${
        isBest ? "border-primary shadow-lg" : "border-border"
      }`}
    >
      {isBest && (
        <div className="bg-primary text-primary-foreground text-xs text-center py-1.5 font-medium rounded-t-[calc(var(--radius)-2px)]">
          Melhor oferta
        </div>
      )}
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          {/* Transportadora info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Truck className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-bold text-sm">{cotacao.transportadora.nome}</p>
                <p className="text-xs text-muted-foreground">{cotacao.transportadora.cidade}</p>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.round(cotacao.transportadora.nota_media)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-muted-foreground/30"
                  }`}
                />
              ))}
              <span className="text-xs text-muted-foreground ml-1">
                {cotacao.transportadora.nota_media.toFixed(1)} ({cotacao.transportadora.total_avaliacoes})
              </span>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-1.5">
              {cotacao.seguro_incluso && (
                <Badge className="bg-green-100 text-green-700 border-green-200 text-xs gap-1">
                  <Shield className="w-3 h-3" />
                  Seguro incluso
                </Badge>
              )}
              {cotacao.transportadora.tipos_caminhao.map((tipo) => (
                <Badge key={tipo} variant="secondary" className="text-xs">
                  {tipo}
                </Badge>
              ))}
            </div>
          </div>

          {/* Price & Action */}
          <div className="flex flex-col items-end gap-3 flex-shrink-0">
            <div className="text-right">
              <p className="text-2xl font-extrabold text-primary">
                {preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
              </p>
              <div className="flex items-center gap-1 justify-end mt-1">
                <Calendar className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {dataDisponivel.toLocaleDateString("pt-BR")}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                válido até {validade.toLocaleDateString("pt-BR")}
              </p>
            </div>
            <Button
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <CheckCircle className="w-4 h-4 mr-1.5" />
              Escolher
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
