"use client"

import { useState } from "react"
import { ITENS_CATALOGO } from "@/types"
import { DraggableItemIcon } from "@/components/canvas/ItemIcon"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search } from "lucide-react"
import { cn } from "@/lib/utils"

const CATEGORIES = [
  { id: "all", label: "Todos" },
  { id: "quarto", label: "Quarto" },
  { id: "cozinha", label: "Cozinha" },
  { id: "sala", label: "Sala" },
  { id: "escritorio", label: "Escrit." },
  { id: "caixas", label: "Caixas" },
]

export function ItemCatalog({ userPlan }: { userPlan: string }) {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")

  const filtered = ITENS_CATALOGO.filter((item) => {
    const matchesSearch =
      !search ||
      item.nome.toLowerCase().includes(search.toLowerCase()) ||
      item.categoria.toLowerCase().includes(search.toLowerCase())
    const matchesCategory =
      activeCategory === "all" || item.categoria === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="flex flex-col h-full bg-background rounded-xl border border-border overflow-hidden">
      {/* Header */}
      <div className="p-3 border-b border-border space-y-2 flex-shrink-0">
        <p className="text-sm font-semibold text-foreground">Catálogo</p>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar..."
            className="pl-8 h-8 text-xs"
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-2 py-0.5 rounded-full text-xs font-medium transition-colors",
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      <div className="flex-1 overflow-y-auto p-2">
        <div className="grid grid-cols-3 gap-1.5">
          {filtered.map((item) => (
            <div key={item.id} className="flex flex-col items-center gap-0.5">
              <DraggableItemIcon item={item} />
              <p className="text-xs text-muted-foreground text-center leading-tight truncate w-full">
                {item.nome.length > 10 ? item.nome.substring(0, 10) + "…" : item.nome}
              </p>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-8 text-muted-foreground text-sm">
            Nenhum item encontrado
          </div>
        )}
      </div>

      <div className="p-2 border-t border-border flex-shrink-0">
        <p className="text-xs text-center text-muted-foreground">
          {ITENS_CATALOGO.length} itens disponíveis
        </p>
      </div>
    </div>
  )
}
