import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Mudanca } from "@/types"
import { toast } from "sonner"

export function useMudancas() {
  return useQuery<Mudanca[]>({
    queryKey: ["mudancas"],
    queryFn: async () => {
      const res = await fetch("/api/mudancas")
      if (!res.ok) throw new Error("Failed to fetch mudancas")
      return res.json()
    },
  })
}

export function useMudanca(id: string) {
  return useQuery<Mudanca>({
    queryKey: ["mudancas", id],
    queryFn: async () => {
      const res = await fetch(`/api/mudancas/${id}`)
      if (!res.ok) throw new Error("Failed to fetch mudanca")
      return res.json()
    },
    enabled: !!id,
  })
}

export function useCreateMudanca() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: {
      endereco_origem: string
      endereco_destino: string
      data_desejada?: string | null
    }) => {
      const res = await fetch("/api/mudancas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || "Failed to create")
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mudancas"] })
      toast.success("Mudança criada com sucesso!")
    },
    onError: (error: Error) => {
      toast.error(error.message)
    },
  })
}

export function useUpdateMudanca() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string
      data: Partial<Mudanca>
    }) => {
      const res = await fetch(`/api/mudancas/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || "Failed to update")
      }
      return res.json()
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["mudancas", id] })
      queryClient.invalidateQueries({ queryKey: ["mudancas"] })
    },
    onError: (error: Error) => {
      toast.error(error.message)
    },
  })
}

export function useDeleteMudanca() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/mudancas/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete")
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mudancas"] })
      toast.success("Mudança removida")
    },
    onError: () => {
      toast.error("Erro ao remover mudança")
    },
  })
}
