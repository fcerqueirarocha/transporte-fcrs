import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { PLAN_LIMITS } from "@/lib/subscription"

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const mudancaId = searchParams.get("mudancaId")

    if (!mudancaId) {
      return NextResponse.json({ error: "mudancaId required" }, { status: 400 })
    }

    const user = await db.user.findUnique({ where: { email: session.user.email } })
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 })

    // Verify ownership
    const mudanca = await db.mudanca.findUnique({
      where: { id: mudancaId, userId: user.id },
    })
    if (!mudanca) return NextResponse.json({ error: "Not found" }, { status: 404 })

    const cotacoes = await db.cotacao.findMany({
      where: { mudancaId },
      include: { transportadora: true },
      orderBy: { preco_centavos: "asc" },
    })

    return NextResponse.json(cotacoes)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await db.user.findUnique({ where: { email: session.user.email } })
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 })

    const body = await request.json()
    const { mudancaId, transportadoraId, preco_centavos, data_disponivel, seguro_incluso, validade } = body

    // Verify ownership
    const mudanca = await db.mudanca.findUnique({
      where: { id: mudancaId, userId: user.id },
    })
    if (!mudanca) return NextResponse.json({ error: "Not found" }, { status: 404 })

    // Check plan limits
    const limits = PLAN_LIMITS[user.plan]
    if (limits.maxCotacoesPorMudanca !== Infinity) {
      const cotacaoCount = await db.cotacao.count({ where: { mudancaId } })
      if (cotacaoCount >= limits.maxCotacoesPorMudanca) {
        return NextResponse.json(
          { error: `Limite de ${limits.maxCotacoesPorMudanca} cotações por mudança atingido.` },
          { status: 403 }
        )
      }
    }

    const cotacao = await db.cotacao.create({
      data: {
        mudancaId,
        transportadoraId,
        preco_centavos,
        data_disponivel: new Date(data_disponivel),
        seguro_incluso: seguro_incluso || false,
        validade: new Date(validade),
      },
      include: { transportadora: true },
    })

    return NextResponse.json(cotacao, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
