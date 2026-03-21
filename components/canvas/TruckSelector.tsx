"use client"

import { CAMINHOES_PADRAO } from "@/types"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Truck } from "lucide-react"

interface TruckSelectorProps {
  selectedId: string
  onSelect: (id: string) => void
  ocupacaoPercent: number
  volumeTotal: number
}

export function TruckSelector({
  selectedId,
  onSelect,
  ocupacaoPercent,
  volumeTotal,
}: TruckSelectorProps) {
  return (
    <div className="flex gap-3 flex-shrink-0 overflow-x-auto pb-1">
      {CAMINHOES_PADRAO.map((caminhao) => {
        const isSelected = caminhao.id === selectedId
        const caminhaoOcupacao = Math.min(
          (volumeTotal / caminhao.capacidade_m3) * 100,
          100
        )
        const isOverCapacity = volumeTotal > caminhao.capacidade_m3

        return (
          <button
            key={caminhao.id}
            onClick={() => onSelect(caminhao.id)}
            className={cn(
              "flex-shrink-0 p-3 rounded-xl border-2 text-left transition-all w-44",
              isSelected
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-border hover:border-primary/30 hover:bg-muted/50"
            )}
          >
            <div className="flex items-center gap-2 mb-2">
              <Truck
                className={cn(
                  "w-5 h-5 flex-shrink-0",
                  isSelected ? "text-primary" : "text-muted-foreground"
                )}
              />
              <span className="font-semibold text-sm">{caminhao.nome}</span>
              {isOverCapacity && isSelected && (
                <Badge className="bg-destructive/10 text-destructive text-xs ml-auto py-0">
                  Cheio
                </Badge>
              )}
            </div>

            <div className="space-y-1 text-xs text-muted-foreground mb-2">
              <p>{caminhao.capacidade_m3} m³ · {caminhao.capacidade_kg} kg</p>
              <p className="text-xs">
                {caminhao.comprimento_cm}×{caminhao.largura_cm}×{caminhao.altura_cm} cm
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Ocupação</span>
                <span
                  className={cn(
                    "font-medium",
                    isOverCapacity
                      ? "text-destructive"
                      : caminhaoOcupacao > 80
                      ? "text-yellow-600"
                      : "text-primary"
                  )}
                >
                  {caminhaoOcupacao.toFixed(0)}%
                </span>
              </div>
              <Progress
                value={caminhaoOcupacao}
                className="h-1.5"
              />
            </div>
          </button>
        )
      })}
    </div>
  )
}
