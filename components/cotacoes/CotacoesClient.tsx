"use client"

import { useState, useMemo } from "react"
import { CotacaoCard } from "./CotacaoCard"
import { CotacaoFilters } from "./CotacaoFilters"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Star } from "lucide-react"
import Link from "next/link"
import { PLAN_LIMITS } from "@/lib/subscription"

interface CotacoesClientProps {
  mudancaId: string
  cotacoes: Array<{
    id: string
    preco_centavos: number
    data_disponivel: Date
    seguro_incluso: boolean
    validade: Date
    transportadora: {
      nome: string
      logo_url: string | null
      nota_media: number
      total_avaliacoes: number
      cidade: string
      tipos_caminhao: string[]
    }
  }>
  userPlan: string
}

export function CotacoesClient({ mudancaId, cotacoes, userPlan }: CotacoesClientProps) {
  const [filters, setFilters] = useState({
    ordenarPor: "preco" as "preco" | "nota" | "data",
    seguroIncluso: null as boolean | null,
    notaMin: null as number | null,
    tipoCaminhao: null as string | null,
  })

  const limits = PLAN_LIMITS[userPlan as keyof typeof PLAN_LIMITS] || PLAN_LIMITS.FREE
  const hasAdvancedFilters = limits.filtrosAvancados

  const filteredCotacoes = useMemo(() => {
    let result = [...cotacoes]

    if (filters.seguroIncluso !== null) {
      result = result.filter((c) => c.seguro_incluso === filters.seguroIncluso)
    }

    if (filters.notaMin !== null) {
      result = result.filter((c) => c.transportadora.nota_media >= filters.notaMin!)
    }

    if (filters.tipoCaminhao !== null) {
      result = result.filter((c) =>
        c.transportadora.tipos_caminhao.includes(filters.tipoCaminhao!)
      )
    }

    result.sort((a, b) => {
      if (filters.ordenarPor === "preco") return a.preco_centavos - b.preco_centavos
      if (filters.ordenarPor === "nota") return b.transportadora.nota_media - a.transportadora.nota_media
      if (filters.ordenarPor === "data")
        return new Date(a.data_disponivel).getTime() - new Date(b.data_disponivel).getTime()
      return 0
    })

    return result
  }, [cotacoes, filters])

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href={`/mudancas/${mudancaId}`}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold">Cotações</h1>
          <p className="text-muted-foreground text-sm">
            {filteredCotacoes.length} cotação(ões) encontrada(s)
          </p>
        </div>
      </div>

      <div className="flex gap-4 items-start">
        {/* Filters */}
        <div className="w-56 flex-shrink-0">
          <CotacaoFilters
            filters={filters}
            onFilterChange={setFilters}
            hasAdvancedFilters={hasAdvancedFilters}
          />
        </div>

        {/* List */}
        <div className="flex-1 space-y-3">
          {cotacoes.length === 0 ? (
            <div className="text-center py-16 bg-background rounded-xl border border-border">
              <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold mb-2">Nenhuma cotação ainda</h3>
              <p className="text-muted-foreground text-sm">
                As cotações aparecerão aqui quando estiverem disponíveis.
              </p>
            </div>
          ) : filteredCotacoes.length === 0 ? (
            <div className="text-center py-12 bg-background rounded-xl border border-border">
              <p className="text-muted-foreground text-sm">
                Nenhuma cotação encontrada com os filtros aplicados.
              </p>
              <Button
                variant="ghost"
                className="mt-2 text-primary text-sm"
                onClick={() =>
                  setFilters({
                    ordenarPor: "preco",
                    seguroIncluso: null,
                    notaMin: null,
                    tipoCaminhao: null,
                  })
                }
              >
                Limpar filtros
              </Button>
            </div>
          ) : (
            filteredCotacoes.map((cotacao, i) => (
              <CotacaoCard
                key={cotacao.id}
                cotacao={cotacao}
                isBest={i === 0 && filters.ordenarPor === "preco"}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
