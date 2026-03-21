export type Plan = "FREE" | "TRIAL" | "PRO"

export type MudancaStatus =
  | "RASCUNHO"
  | "AGUARDANDO_COTACAO"
  | "COTADO"
  | "CONFIRMADO"
  | "CONCLUIDO"
  | "CANCELADO"

export interface ItemCatalog {
  id: string
  nome: string
  categoria: string
  icone_url?: string | null
  largura_cm: number
  altura_cm: number
  profundidade_cm: number
  peso_kg: number
  volume_m3: number
}

export interface Caminhao {
  id: string
  nome: string
  tipo: string
  capacidade_m3: number
  capacidade_kg: number
  comprimento_cm: number
  largura_cm: number
  altura_cm: number
  imagem_url?: string | null
}

export interface Transportadora {
  id: string
  nome: string
  logo_url?: string | null
  nota_media: number
  total_avaliacoes: number
  cidade: string
  tipos_caminhao: string[]
}

export interface Cotacao {
  id: string
  mudancaId: string
  transportadoraId: string
  preco_centavos: number
  data_disponivel: string
  seguro_incluso: boolean
  validade: string
  createdAt: string
  transportadora: Transportadora
}

export interface ItemPosicionado {
  item_id: string
  x: number
  y: number
  rotacao: number
  item?: ItemCatalog
}

export interface CargaLayout {
  id: string
  mudancaId: string
  caminhaoId: string
  itens_posicionados: ItemPosicionado[]
  ocupacao_percentual: number
}

export interface MudancaItem {
  item_id: string
  quantidade: number
  item?: ItemCatalog
}

export interface Mudanca {
  id: string
  userId: string
  endereco_origem: string
  endereco_destino: string
  data_desejada?: string | null
  itens: MudancaItem[]
  caminhao_id?: string | null
  status: MudancaStatus
  createdAt: string
  updatedAt: string
  cotacoes?: Cotacao[]
  cargaLayouts?: CargaLayout[]
}

export interface UserSubscription {
  plan: Plan
  trialEndsAt?: string | null
  stripeCurrentPeriodEnd?: string | null
  stripeCustomerId?: string | null
  stripeSubscriptionId?: string | null
}

export type CaminhaoTipo = "Fiorino" | "HR" | "3/4" | "Bau"

export const CAMINHOES_PADRAO: Caminhao[] = [
  {
    id: "fiorino",
    nome: "Fiorino",
    tipo: "Fiorino",
    capacidade_m3: 1.5,
    capacidade_kg: 650,
    comprimento_cm: 190,
    largura_cm: 130,
    altura_cm: 110,
  },
  {
    id: "hr",
    nome: "HR",
    tipo: "HR",
    capacidade_m3: 6,
    capacidade_kg: 1500,
    comprimento_cm: 320,
    largura_cm: 180,
    altura_cm: 150,
  },
  {
    id: "tres-quartos",
    nome: "3/4",
    tipo: "3/4",
    capacidade_m3: 12,
    capacidade_kg: 3000,
    comprimento_cm: 480,
    largura_cm: 210,
    altura_cm: 180,
  },
  {
    id: "bau",
    nome: "Baú",
    tipo: "Bau",
    capacidade_m3: 40,
    capacidade_kg: 10000,
    comprimento_cm: 750,
    largura_cm: 240,
    altura_cm: 230,
  },
]

export const ITENS_CATALOGO: ItemCatalog[] = [
  // Quarto
  { id: "cama-solteiro", nome: "Cama Solteiro", categoria: "quarto", largura_cm: 90, altura_cm: 50, profundidade_cm: 200, peso_kg: 30, volume_m3: 0.9 },
  { id: "cama-casal", nome: "Cama Casal", categoria: "quarto", largura_cm: 140, altura_cm: 50, profundidade_cm: 200, peso_kg: 45, volume_m3: 1.4 },
  { id: "cama-queen", nome: "Cama Queen", categoria: "quarto", largura_cm: 160, altura_cm: 50, profundidade_cm: 200, peso_kg: 55, volume_m3: 1.6 },
  { id: "guarda-roupa-2p", nome: "Guarda-roupa 2 Portas", categoria: "quarto", largura_cm: 100, altura_cm: 200, profundidade_cm: 50, peso_kg: 60, volume_m3: 1.0 },
  { id: "guarda-roupa-4p", nome: "Guarda-roupa 4 Portas", categoria: "quarto", largura_cm: 200, altura_cm: 200, profundidade_cm: 50, peso_kg: 90, volume_m3: 2.0 },
  { id: "guarda-roupa-6p", nome: "Guarda-roupa 6 Portas", categoria: "quarto", largura_cm: 270, altura_cm: 200, profundidade_cm: 50, peso_kg: 120, volume_m3: 2.7 },
  { id: "comoda", nome: "Cômoda", categoria: "quarto", largura_cm: 100, altura_cm: 80, profundidade_cm: 45, peso_kg: 35, volume_m3: 0.36 },
  { id: "criado-mudo", nome: "Criado-mudo", categoria: "quarto", largura_cm: 45, altura_cm: 60, profundidade_cm: 40, peso_kg: 15, volume_m3: 0.11 },
  { id: "penteadeira", nome: "Penteadeira", categoria: "quarto", largura_cm: 100, altura_cm: 140, profundidade_cm: 45, peso_kg: 40, volume_m3: 0.63 },
  { id: "colchao-solteiro", nome: "Colchão Solteiro", categoria: "quarto", largura_cm: 90, altura_cm: 20, profundidade_cm: 190, peso_kg: 12, volume_m3: 0.34 },
  { id: "colchao-casal", nome: "Colchão Casal", categoria: "quarto", largura_cm: 138, altura_cm: 20, profundidade_cm: 188, peso_kg: 18, volume_m3: 0.52 },
  // Cozinha
  { id: "geladeira", nome: "Geladeira", categoria: "cozinha", largura_cm: 70, altura_cm: 170, profundidade_cm: 70, peso_kg: 65, volume_m3: 0.83 },
  { id: "fogao", nome: "Fogão", categoria: "cozinha", largura_cm: 60, altura_cm: 85, profundidade_cm: 60, peso_kg: 25, volume_m3: 0.31 },
  { id: "microondas", nome: "Microondas", categoria: "cozinha", largura_cm: 50, altura_cm: 35, profundidade_cm: 40, peso_kg: 12, volume_m3: 0.07 },
  { id: "maquina-lavar", nome: "Máquina de Lavar", categoria: "cozinha", largura_cm: 60, altura_cm: 85, profundidade_cm: 55, peso_kg: 60, volume_m3: 0.28 },
  { id: "freezer", nome: "Freezer", categoria: "cozinha", largura_cm: 60, altura_cm: 85, profundidade_cm: 55, peso_kg: 40, volume_m3: 0.28 },
  { id: "mesa-jantar", nome: "Mesa de Jantar", categoria: "cozinha", largura_cm: 160, altura_cm: 75, profundidade_cm: 90, peso_kg: 35, volume_m3: 1.08 },
  { id: "cadeira-jantar", nome: "Cadeira de Jantar", categoria: "cozinha", largura_cm: 45, altura_cm: 90, profundidade_cm: 45, peso_kg: 5, volume_m3: 0.18 },
  { id: "armario-cozinha", nome: "Armário de Cozinha", categoria: "cozinha", largura_cm: 120, altura_cm: 200, profundidade_cm: 45, peso_kg: 70, volume_m3: 1.08 },
  { id: "liquidificador", nome: "Liquidificador", categoria: "cozinha", largura_cm: 20, altura_cm: 40, profundidade_cm: 20, peso_kg: 2, volume_m3: 0.016 },
  // Sala
  { id: "sofa-2l", nome: "Sofá 2 Lugares", categoria: "sala", largura_cm: 150, altura_cm: 85, profundidade_cm: 80, peso_kg: 40, volume_m3: 1.02 },
  { id: "sofa-3l", nome: "Sofá 3 Lugares", categoria: "sala", largura_cm: 210, altura_cm: 85, profundidade_cm: 80, peso_kg: 55, volume_m3: 1.43 },
  { id: "sofa-canto", nome: "Sofá de Canto", categoria: "sala", largura_cm: 280, altura_cm: 85, profundidade_cm: 180, peso_kg: 90, volume_m3: 4.28 },
  { id: "tv-42", nome: 'TV 42"', categoria: "sala", largura_cm: 100, altura_cm: 60, profundidade_cm: 10, peso_kg: 10, volume_m3: 0.06 },
  { id: "tv-55", nome: 'TV 55"', categoria: "sala", largura_cm: 130, altura_cm: 75, profundidade_cm: 10, peso_kg: 14, volume_m3: 0.10 },
  { id: "rack-tv", nome: "Rack para TV", categoria: "sala", largura_cm: 150, altura_cm: 50, profundidade_cm: 40, peso_kg: 20, volume_m3: 0.30 },
  { id: "mesa-centro", nome: "Mesa de Centro", categoria: "sala", largura_cm: 120, altura_cm: 45, profundidade_cm: 60, peso_kg: 15, volume_m3: 0.32 },
  { id: "estante", nome: "Estante", categoria: "sala", largura_cm: 120, altura_cm: 200, profundidade_cm: 30, peso_kg: 40, volume_m3: 0.72 },
  { id: "poltrona", nome: "Poltrona", categoria: "sala", largura_cm: 90, altura_cm: 90, profundidade_cm: 80, peso_kg: 20, volume_m3: 0.65 },
  { id: "home-theater", nome: "Home Theater", categoria: "sala", largura_cm: 50, altura_cm: 40, profundidade_cm: 30, peso_kg: 8, volume_m3: 0.06 },
  // Escritório
  { id: "mesa-escritorio", nome: "Mesa Escritório", categoria: "escritorio", largura_cm: 140, altura_cm: 75, profundidade_cm: 70, peso_kg: 30, volume_m3: 0.74 },
  { id: "cadeira-escritorio", nome: "Cadeira Escritório", categoria: "escritorio", largura_cm: 60, altura_cm: 120, profundidade_cm: 60, peso_kg: 12, volume_m3: 0.43 },
  { id: "armario-arquivo", nome: "Armário Arquivo", categoria: "escritorio", largura_cm: 90, altura_cm: 140, profundidade_cm: 45, peso_kg: 45, volume_m3: 0.57 },
  { id: "impressora", nome: "Impressora", categoria: "escritorio", largura_cm: 50, altura_cm: 30, profundidade_cm: 40, peso_kg: 8, volume_m3: 0.06 },
  { id: "computador-desktop", nome: "Computador Desktop", categoria: "escritorio", largura_cm: 50, altura_cm: 45, profundidade_cm: 20, peso_kg: 8, volume_m3: 0.045 },
  { id: "monitor", nome: "Monitor", categoria: "escritorio", largura_cm: 60, altura_cm: 45, profundidade_cm: 15, peso_kg: 5, volume_m3: 0.041 },
  { id: "livros", nome: "Caixa de Livros", categoria: "escritorio", largura_cm: 40, altura_cm: 40, profundidade_cm: 30, peso_kg: 15, volume_m3: 0.048 },
  // Caixas
  { id: "caixa-p", nome: "Caixa P", categoria: "caixas", largura_cm: 30, altura_cm: 30, profundidade_cm: 30, peso_kg: 5, volume_m3: 0.027 },
  { id: "caixa-m", nome: "Caixa M", categoria: "caixas", largura_cm: 40, altura_cm: 40, profundidade_cm: 40, peso_kg: 8, volume_m3: 0.064 },
  { id: "caixa-g", nome: "Caixa G", categoria: "caixas", largura_cm: 50, altura_cm: 50, profundidade_cm: 50, peso_kg: 12, volume_m3: 0.125 },
  { id: "caixa-xg", nome: "Caixa XG", categoria: "caixas", largura_cm: 60, altura_cm: 60, profundidade_cm: 60, peso_kg: 18, volume_m3: 0.216 },
  { id: "mala-grande", nome: "Mala Grande", categoria: "caixas", largura_cm: 75, altura_cm: 30, profundidade_cm: 50, peso_kg: 4, volume_m3: 0.11 },
]
