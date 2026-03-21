"use client"

import { useState, useCallback } from "react"
import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  useSensor,
  useSensors,
  PointerSensor,
  useDroppable,
} from "@dnd-kit/core"
import { ItemCatalog } from "@/components/catalogo/ItemCatalog"
import { CargoSummary } from "@/components/resumo/CargoSummary"
import { TruckSelector } from "@/components/canvas/TruckSelector"
import { ItemIcon } from "@/components/canvas/ItemIcon"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Save, Loader2, RotateCcw, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import { ITENS_CATALOGO, CAMINHOES_PADRAO, type ItemCatalog as ItemType, type Caminhao } from "@/types"

interface CanvasItem {
  item_id: string
  x: number
  y: number
  rotacao: number
  uniqueId: string
}

interface CargoCanvasProps {
  mudancaId: string
  initialItens: Array<{ item_id: string; quantidade: number }>
  initialCaminhaoId?: string
  initialLayout: Array<{ item_id: string; x: number; y: number; rotacao: number }>
  userPlan: string
}

function TruckDropZone({
  caminhao,
  canvasItems,
  onRemoveItem,
}: {
  caminhao: Caminhao | null
  canvasItems: CanvasItem[]
  onRemoveItem: (uniqueId: string) => void
}) {
  const { setNodeRef, isOver } = useDroppable({ id: "truck-zone" })

  if (!caminhao) {
    return (
      <div className="flex-1 flex items-center justify-center border-2 border-dashed border-border rounded-xl bg-muted/30">
        <p className="text-muted-foreground text-sm">Selecione um caminhão acima</p>
      </div>
    )
  }

  const SCALE = 1.5 // pixels per cm
  const canvasWidth = Math.min(caminhao.comprimento_cm * SCALE, 700)
  const canvasHeight = Math.min(caminhao.largura_cm * SCALE, 300)

  return (
    <div className="flex-1 overflow-auto">
      <div
        ref={setNodeRef}
        className="relative border-2 rounded-xl transition-colors mx-auto"
        style={{
          width: `${canvasWidth}px`,
          height: `${canvasHeight}px`,
          borderColor: isOver ? "hsl(var(--primary))" : "hsl(var(--border))",
          backgroundColor: isOver ? "hsl(var(--primary) / 0.05)" : "hsl(var(--muted) / 0.3)",
        }}
      >
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Truck outline label */}
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className="text-xs">
            {caminhao.nome} — {caminhao.comprimento_cm}cm × {caminhao.largura_cm}cm
          </Badge>
        </div>

        {/* Canvas Items */}
        {canvasItems.map((canvasItem) => {
          const item = ITENS_CATALOGO.find((i) => i.id === canvasItem.item_id)
          if (!item) return null

          const itemW = Math.max((item.largura_cm / caminhao.comprimento_cm) * canvasWidth, 24)
          const itemH = Math.max((item.profundidade_cm / caminhao.largura_cm) * canvasHeight, 24)

          return (
            <div
              key={canvasItem.uniqueId}
              className="absolute cursor-move"
              style={{
                left: `${Math.min(canvasItem.x, canvasWidth - itemW)}px`,
                top: `${Math.min(canvasItem.y, canvasHeight - itemH)}px`,
                width: `${itemW}px`,
                height: `${itemH}px`,
              }}
              onDoubleClick={() => onRemoveItem(canvasItem.uniqueId)}
              title={`${item.nome} (duplo clique para remover)`}
            >
              <ItemIcon item={item} width={itemW} height={itemH} />
            </div>
          )
        })}

        {canvasItems.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-muted-foreground text-sm text-center px-4">
              Arraste itens do catálogo para cá
              <br />
              <span className="text-xs">(duplo clique para remover)</span>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export function CargoCanvas({
  mudancaId,
  initialItens,
  initialCaminhaoId,
  initialLayout,
  userPlan,
}: CargoCanvasProps) {
  const [selectedCaminhaoId, setSelectedCaminhaoId] = useState<string>(
    initialCaminhaoId || CAMINHOES_PADRAO[1].id
  )
  const [canvasItems, setCanvasItems] = useState<CanvasItem[]>(() =>
    initialLayout.map((item, i) => ({
      ...item,
      uniqueId: `${item.item_id}-${i}`,
    }))
  )
  const [activeItem, setActiveItem] = useState<ItemType | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  )

  const selectedCaminhao = CAMINHOES_PADRAO.find((c) => c.id === selectedCaminhaoId) || null

  const maxItens = userPlan === "FREE" ? 15 : Infinity
  const totalItens = canvasItems.length

  const volumeTotal = canvasItems.reduce((sum, ci) => {
    const item = ITENS_CATALOGO.find((i) => i.id === ci.item_id)
    return sum + (item?.volume_m3 || 0)
  }, 0)

  const pesoTotal = canvasItems.reduce((sum, ci) => {
    const item = ITENS_CATALOGO.find((i) => i.id === ci.item_id)
    return sum + (item?.peso_kg || 0)
  }, 0)

  const ocupacaoPercent = selectedCaminhao
    ? Math.min((volumeTotal / selectedCaminhao.capacidade_m3) * 100, 100)
    : 0

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const data = event.active.data.current
    if (data?.item) {
      setActiveItem(data.item as ItemType)
    }
  }, [])

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      setActiveItem(null)
      const { active, over } = event

      if (over?.id === "truck-zone" && active.data.current?.item) {
        if (maxItens !== Infinity && totalItens >= maxItens) {
          toast.error(`Limite de ${maxItens} itens atingido no plano FREE. Faça upgrade para PRO.`)
          return
        }

        const item = active.data.current.item as ItemType
        const newItem: CanvasItem = {
          item_id: item.id,
          x: 20 + Math.random() * 100,
          y: 20 + Math.random() * 60,
          rotacao: 0,
          uniqueId: `${item.id}-${Date.now()}`,
        }
        setCanvasItems((prev) => [...prev, newItem])
      }
    },
    [maxItens, totalItens]
  )

  const handleRemoveItem = useCallback((uniqueId: string) => {
    setCanvasItems((prev) => prev.filter((i) => i.uniqueId !== uniqueId))
  }, [])

  const handleClearCanvas = () => {
    setCanvasItems([])
  }

  const handleSave = async () => {
    try {
      setIsSaving(true)

      // Save canvas layout
      await fetch("/api/mudancas/" + mudancaId, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caminhao_id: selectedCaminhaoId,
          itens: canvasItems.reduce(
            (acc, ci) => {
              const existing = acc.find((a: { item_id: string; quantidade: number }) => a.item_id === ci.item_id)
              if (existing) {
                existing.quantidade++
              } else {
                acc.push({ item_id: ci.item_id, quantidade: 1 })
              }
              return acc
            },
            [] as Array<{ item_id: string; quantidade: number }>
          ),
        }),
      })

      toast.success("Canvas salvo com sucesso!")
    } catch {
      toast.error("Erro ao salvar. Tente novamente.")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex flex-col h-full gap-4">
        {/* Header */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <Link href={`/mudancas/${mudancaId}`}>
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold flex-1">Canvas de Carga</h1>
          <Button variant="outline" size="sm" onClick={handleClearCanvas}>
            <RotateCcw className="w-4 h-4 mr-1.5" />
            Limpar
          </Button>
          <Button
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-1.5" />
            )}
            Salvar
          </Button>
        </div>

        {/* Truck Selector */}
        <TruckSelector
          selectedId={selectedCaminhaoId}
          onSelect={setSelectedCaminhaoId}
          ocupacaoPercent={ocupacaoPercent}
          volumeTotal={volumeTotal}
        />

        {/* Main Area */}
        <div className="flex-1 flex gap-4 min-h-0">
          {/* Catalog */}
          <div className="w-64 flex-shrink-0 overflow-y-auto">
            <ItemCatalog userPlan={userPlan} />
          </div>

          {/* Canvas Zone */}
          <div className="flex-1 flex flex-col gap-3 min-w-0">
            <TruckDropZone
              caminhao={selectedCaminhao}
              canvasItems={canvasItems}
              onRemoveItem={handleRemoveItem}
            />
          </div>

          {/* Summary */}
          <div className="w-56 flex-shrink-0">
            <CargoSummary
              volumeTotal={volumeTotal}
              pesoTotal={pesoTotal}
              ocupacaoPercent={ocupacaoPercent}
              totalItens={totalItens}
              caminhao={selectedCaminhao}
            />
          </div>
        </div>
      </div>

      <DragOverlay>
        {activeItem ? (
          <div className="opacity-80">
            <ItemIcon item={activeItem} width={64} height={64} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
