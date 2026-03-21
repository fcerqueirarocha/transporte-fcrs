"use client"

import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Filter, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface FilterState {
  ordenarPor: "preco" | "nota" | "data"
  seguroIncluso: boolean | null
  notaMin: number | null
  tipoCaminhao: string | null
}

interface CotacaoFiltersProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  hasAdvancedFilters: boolean
}

export function CotacaoFilters({
  filters,
  onFilterChange,
  hasAdvancedFilters,
}: CotacaoFiltersProps) {
  const activeFilterCount = [
    filters.seguroIncluso !== null,
    filters.notaMin !== null,
    filters.tipoCaminhao !== null,
  ].filter(Boolean).length

  const clearFilters = () => {
    onFilterChange({
      ordenarPor: "preco",
      seguroIncluso: null,
      notaMin: null,
      tipoCaminhao: null,
    })
  }

  return (
    <div className="bg-background rounded-xl border border-border p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold">Filtros</span>
          {activeFilterCount > 0 && (
            <Badge className="bg-primary text-primary-foreground text-xs">
              {activeFilterCount}
            </Badge>
          )}
        </div>
        {activeFilterCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-xs text-muted-foreground h-7"
          >
            <X className="w-3.5 h-3.5 mr-1" />
            Limpar
          </Button>
        )}
      </div>

      {/* Ordenar por */}
      <div className="space-y-1.5">
        <Label className="text-xs font-medium text-muted-foreground">Ordenar por</Label>
        <Select
          value={filters.ordenarPor}
          onValueChange={(val) =>
            onFilterChange({ ...filters, ordenarPor: val as FilterState["ordenarPor"] })
          }
        >
          <SelectTrigger className="h-8 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="preco">Menor preço</SelectItem>
            <SelectItem value="nota">Melhor avaliação</SelectItem>
            <SelectItem value="data">Data mais próxima</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Advanced filters - gated */}
      {hasAdvancedFilters ? (
        <>
          {/* Seguro incluso */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium text-muted-foreground">Seguro</Label>
            <div className="flex gap-2">
              {[
                { label: "Todos", value: null },
                { label: "Com seguro", value: true },
                { label: "Sem seguro", value: false },
              ].map((opt) => (
                <button
                  key={String(opt.value)}
                  onClick={() => onFilterChange({ ...filters, seguroIncluso: opt.value })}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-xs font-medium transition-colors flex-1",
                    filters.seguroIncluso === opt.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/70"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Nota mínima */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium text-muted-foreground">Nota mínima</Label>
            <div className="flex gap-1.5">
              {[null, 3, 4, 4.5].map((nota) => (
                <button
                  key={String(nota)}
                  onClick={() => onFilterChange({ ...filters, notaMin: nota })}
                  className={cn(
                    "px-2 py-1 rounded-lg text-xs font-medium transition-colors flex-1",
                    filters.notaMin === nota
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/70"
                  )}
                >
                  {nota === null ? "Todos" : `${nota}+`}
                </button>
              ))}
            </div>
          </div>

          {/* Tipo de caminhão */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium text-muted-foreground">Tipo de caminhão</Label>
            <div className="flex flex-wrap gap-1.5">
              {[null, "Fiorino", "HR", "3/4", "Baú"].map((tipo) => (
                <button
                  key={String(tipo)}
                  onClick={() => onFilterChange({ ...filters, tipoCaminhao: tipo })}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-xs font-medium transition-colors",
                    filters.tipoCaminhao === tipo
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/70"
                  )}
                >
                  {tipo === null ? "Todos" : tipo}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 text-center">
          <p className="text-xs text-muted-foreground mb-2">
            Filtros avançados disponíveis no plano PRO
          </p>
          <Badge className="bg-primary text-primary-foreground text-xs">Upgrade para PRO</Badge>
        </div>
      )}
    </div>
  )
}
