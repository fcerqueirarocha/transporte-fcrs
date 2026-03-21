"use client"

import { useDraggable } from "@dnd-kit/core"
import { ItemCatalog } from "@/types"
import { cn } from "@/lib/utils"

const categoryColors: Record<string, string> = {
  quarto: "bg-purple-100 border-purple-300 text-purple-700",
  cozinha: "bg-orange-100 border-orange-300 text-orange-700",
  sala: "bg-blue-100 border-blue-300 text-blue-700",
  escritorio: "bg-green-100 border-green-300 text-green-700",
  caixas: "bg-yellow-100 border-yellow-300 text-yellow-700",
}

const categoryEmoji: Record<string, string> = {
  quarto: "🛏️",
  cozinha: "🍳",
  sala: "🛋️",
  escritorio: "💼",
  caixas: "📦",
}

const itemEmoji: Record<string, string> = {
  "cama-solteiro": "🛏️",
  "cama-casal": "🛏️",
  "cama-queen": "🛏️",
  "guarda-roupa-2p": "🚪",
  "guarda-roupa-4p": "🚪",
  "guarda-roupa-6p": "🚪",
  "comoda": "🗃️",
  "criado-mudo": "📦",
  "penteadeira": "🪞",
  "colchao-solteiro": "🛏️",
  "colchao-casal": "🛏️",
  "geladeira": "❄️",
  "fogao": "🔥",
  "microondas": "📡",
  "maquina-lavar": "🫧",
  "freezer": "🧊",
  "mesa-jantar": "🍽️",
  "cadeira-jantar": "🪑",
  "armario-cozinha": "🚪",
  "liquidificador": "🥤",
  "sofa-2l": "🛋️",
  "sofa-3l": "🛋️",
  "sofa-canto": "🛋️",
  "tv-42": "📺",
  "tv-55": "📺",
  "rack-tv": "🗄️",
  "mesa-centro": "🪵",
  "estante": "📚",
  "poltrona": "🪑",
  "home-theater": "🔊",
  "mesa-escritorio": "🖥️",
  "cadeira-escritorio": "🪑",
  "armario-arquivo": "🗄️",
  "impressora": "🖨️",
  "computador-desktop": "💻",
  "monitor": "🖥️",
  "livros": "📚",
  "caixa-p": "📦",
  "caixa-m": "📦",
  "caixa-g": "📦",
  "caixa-xg": "📦",
  "mala-grande": "🧳",
}

interface ItemIconProps {
  item: ItemCatalog
  width?: number
  height?: number
  draggable?: boolean
}

export function ItemIcon({ item, width = 60, height = 60, draggable = false }: ItemIconProps) {
  const emoji = itemEmoji[item.id] || categoryEmoji[item.categoria] || "📦"
  const colorClass = categoryColors[item.categoria] || "bg-muted border-border text-muted-foreground"

  const fontSize = Math.min(width, height) * 0.4

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded border-2 transition-all",
        colorClass
      )}
      style={{ width: `${width}px`, height: `${height}px` }}
      title={`${item.nome} (${item.volume_m3.toFixed(2)} m³, ${item.peso_kg} kg)`}
    >
      <span style={{ fontSize: `${fontSize}px`, lineHeight: 1 }}>{emoji}</span>
      {height > 40 && (
        <span
          className="text-center leading-tight mt-0.5 font-medium truncate w-full px-1"
          style={{ fontSize: `${Math.max(fontSize * 0.3, 8)}px` }}
        >
          {item.nome.length > 8 ? item.nome.substring(0, 8) + "…" : item.nome}
        </span>
      )}
    </div>
  )
}

export function DraggableItemIcon({ item }: { item: ItemCatalog }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `catalog-${item.id}`,
    data: { item },
  })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={cn(
        "cursor-grab active:cursor-grabbing transition-opacity",
        isDragging && "opacity-30"
      )}
    >
      <ItemIcon item={item} width={64} height={56} />
    </div>
  )
}
