import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Cotacao } from "@/types"
import { toast } from "sonner"

export function useCotacoes(mudancaId: string) {
  return useQuery<Cotacao[]>({
    queryKey: ["cotacoes", mudancaId],
    queryFn: async () => {
      const res = await fetch(`/api/cotacoes?mudancaId=${mudancaId}`)
      if (!res.ok) throw new Error("Failed to fetch cotacoes")
      return res.json()
    },
    enabled: !!mudancaId,
  })
}

export function useCreateCotacao() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: {
      mudancaId: string
      transportadoraId: string
      preco_centavos: number
      data_disponivel: string
      seguro_incluso: boolean
      validade: string
    }) => {
      const res = await fetch("/api/cotacoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || "Failed to create cotacao")
      }
      return res.json()
    },
    onSuccess: (_, { mudancaId }) => {
      queryClient.invalidateQueries({ queryKey: ["cotacoes", mudancaId] })
      queryClient.invalidateQueries({ queryKey: ["mudancas", mudancaId] })
      toast.success("Cotação criada!")
    },
    onError: (error: Error) => {
      toast.error(error.message)
    },
  })
}
