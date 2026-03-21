import { useQuery } from "@tanstack/react-query"
import { ItemCatalog } from "@/types"
import { ITENS_CATALOGO } from "@/types"

export function useItens(categoria?: string, search?: string) {
  return useQuery<ItemCatalog[]>({
    queryKey: ["itens", { categoria, search }],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (categoria) params.set("categoria", categoria)
      if (search) params.set("search", search)

      const res = await fetch(`/api/itens?${params.toString()}`)
      if (!res.ok) throw new Error("Failed to fetch itens")
      return res.json()
    },
    // Use local data as fallback
    initialData: ITENS_CATALOGO.filter((item) => {
      if (categoria && item.categoria !== categoria) return false
      if (search && !item.nome.toLowerCase().includes(search.toLowerCase())) return false
      return true
    }),
    staleTime: Infinity,
  })
}
