import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { CotacaoCard } from "../../components/cotacoes/CotacaoCard"

const meta: Meta<typeof CotacaoCard> = {
  title: "Components/CotacaoCard",
  component: CotacaoCard,
  parameters: {
    layout: "padded",
  },
}

export default meta

type Story = StoryObj<typeof CotacaoCard>

const baseCotacao = {
  id: "cot-1",
  preco_centavos: 45000,
  data_disponivel: new Date("2026-04-15"),
  seguro_incluso: true,
  validade: new Date("2026-03-31"),
  transportadora: {
    nome: "Transportadora São Paulo",
    logo_url: null,
    nota_media: 4.7,
    total_avaliacoes: 234,
    cidade: "Porto Alegre, RS",
    tipos_caminhao: ["HR", "3/4"],
  },
}

export const BestOffer: Story = {
  args: {
    cotacao: baseCotacao,
    isBest: true,
  },
}

export const Regular: Story = {
  args: {
    cotacao: {
      ...baseCotacao,
      id: "cot-2",
      preco_centavos: 67500,
      seguro_incluso: false,
      transportadora: {
        ...baseCotacao.transportadora,
        nome: "Mudanças Gaúcho",
        nota_media: 4.2,
        total_avaliacoes: 89,
        tipos_caminhao: ["Baú"],
      },
    },
    isBest: false,
  },
}

export const LowRating: Story = {
  args: {
    cotacao: {
      ...baseCotacao,
      id: "cot-3",
      preco_centavos: 32000,
      seguro_incluso: false,
      transportadora: {
        ...baseCotacao.transportadora,
        nome: "Frete Rápido",
        nota_media: 3.2,
        total_avaliacoes: 15,
        tipos_caminhao: ["Fiorino"],
      },
    },
    isBest: false,
  },
}
