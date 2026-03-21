"use client"

import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Package, Weight, Truck } from "lucide-react"
import { cn } from "@/lib/utils"
import { Caminhao } from "@/types"

interface CargoSummaryProps {
  volumeTotal: number
  pesoTotal: number
  ocupacaoPercent: number
  totalItens: number
  caminhao: Caminhao | null
}

export function CargoSummary({
  volumeTotal,
  pesoTotal,
  ocupacaoPercent,
  totalItens,
  caminhao,
}: CargoSummaryProps) {
  const isOverCapacity = ocupacaoPercent >= 100
  const isNearCapacity = ocupacaoPercent >= 80

  return (
    <div className="flex flex-col gap-3 bg-background rounded-xl border border-border p-4 h-full">
      <p className="text-sm font-semibold text-foreground">Resumo</p>

      {/* Stats */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Package className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Itens</p>
            <p className="text-lg font-extrabold text-foreground leading-none">{totalItens}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Truck className="w-4 h-4 text-accent-foreground" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Volume</p>
            <p className="text-lg font-extrabold text-foreground leading-none">
              {volumeTotal.toFixed(1)} m³
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Weight className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Peso Est.</p>
            <p className="text-lg font-extrabold text-foreground leading-none">
              {pesoTotal.toFixed(0)} kg
            </p>
          </div>
        </div>
      </div>

      {/* Occupancy */}
      {caminhao && (
        <div className="space-y-2 pt-2 border-t border-border">
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">Ocupação</p>
            <span
              className={cn(
                "text-lg font-extrabold leading-none",
                isOverCapacity
                  ? "text-destructive"
                  : isNearCapacity
                  ? "text-yellow-600"
                  : "text-primary"
              )}
            >
              {ocupacaoPercent.toFixed(0)}%
            </span>
          </div>
          <Progress
            value={Math.min(ocupacaoPercent, 100)}
            className={cn(
              "h-2",
              isOverCapacity
                ? "[&>[role=progressbar]]:bg-destructive"
                : isNearCapacity
                ? "[&>[role=progressbar]]:bg-yellow-500"
                : ""
            )}
          />
          <p className="text-xs text-muted-foreground">
            {caminhao.nome}: {caminhao.capacidade_m3} m³
          </p>
        </div>
      )}

      {/* Alert */}
      {isOverCapacity && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-2.5 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
          <p className="text-xs text-destructive">
            Carga acima da capacidade! Remova itens ou escolha um caminhão maior.
          </p>
        </div>
      )}

      {isNearCapacity && !isOverCapacity && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2.5 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-yellow-700">
            Carga próxima do limite. Considere um caminhão maior.
          </p>
        </div>
      )}

      {/* Caminhão recommendation */}
      {caminhao && volumeTotal > 0 && !isOverCapacity && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-2.5">
          <p className="text-xs text-primary font-medium">Caminhão ideal</p>
          <p className="text-xs text-muted-foreground mt-0.5">{caminhao.nome} recomendado</p>
        </div>
      )}
    </div>
  )
}
