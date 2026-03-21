import { z } from "zod"

export const mudancaSchema = z.object({
  endereco_origem: z.string().min(5, "Endereço de origem é obrigatório"),
  endereco_destino: z.string().min(5, "Endereço de destino é obrigatório"),
  data_desejada: z.string().optional().nullable(),
  caminhao_id: z.string().optional().nullable(),
  itens: z.array(
    z.object({
      item_id: z.string(),
      quantidade: z.number().int().min(1),
    })
  ).optional().default([]),
})

export const cotacaoSchema = z.object({
  mudancaId: z.string().min(1),
  transportadoraId: z.string().min(1),
  preco_centavos: z.number().int().min(1),
  data_disponivel: z.string(),
  seguro_incluso: z.boolean().default(false),
  validade: z.string(),
})

export const cargaLayoutSchema = z.object({
  mudancaId: z.string().min(1),
  caminhaoId: z.string().min(1),
  itens_posicionados: z.array(
    z.object({
      item_id: z.string(),
      x: z.number(),
      y: z.number(),
      rotacao: z.number().default(0),
    })
  ).default([]),
  ocupacao_percentual: z.number().min(0).max(100).default(0),
})

export const itemFiltroSchema = z.object({
  categoria: z.string().optional(),
  search: z.string().optional(),
})

export const cotacaoFiltroSchema = z.object({
  precoMin: z.number().optional(),
  precoMax: z.number().optional(),
  notaMin: z.number().min(0).max(5).optional(),
  dataDisponivel: z.string().optional(),
  seguroIncluso: z.boolean().optional(),
  tipoCaminhao: z.string().optional(),
  ordenarPor: z.enum(["preco", "nota", "data"]).optional().default("preco"),
})

export type MudancaFormData = z.infer<typeof mudancaSchema>
export type CotacaoFormData = z.infer<typeof cotacaoSchema>
export type CargaLayoutFormData = z.infer<typeof cargaLayoutSchema>
export type CotacaoFiltroData = z.infer<typeof cotacaoFiltroSchema>
