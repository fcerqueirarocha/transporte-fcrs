import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { mudancaSchema } from "@/lib/validations"
import { PLAN_LIMITS } from "@/lib/subscription"

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await db.user.findUnique({ where: { email: session.user.email } })
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 })

    const mudancas = await db.mudanca.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: {
        cotacoes: {
          include: { transportadora: true },
        },
      },
    })

    return NextResponse.json(mudancas)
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
    const result = mudancaSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json({ error: result.error.issues[0].message }, { status: 400 })
    }

    // Check plan limits
    const limits = PLAN_LIMITS[user.plan as keyof typeof PLAN_LIMITS]
    if (limits.maxMudancasAtivas !== Infinity) {
      const activeMudancas = await db.mudanca.count({
        where: {
          userId: user.id,
          status: { in: ["RASCUNHO", "AGUARDANDO_COTACAO", "COTADO", "CONFIRMADO"] },
        },
      })

      if (activeMudancas >= limits.maxMudancasAtivas) {
        return NextResponse.json(
          { error: `Limite de ${limits.maxMudancasAtivas} mudança(s) ativa(s) atingido. Faça upgrade para PRO.` },
          { status: 403 }
        )
      }
    }

    const mudanca = await db.mudanca.create({
      data: {
        userId: user.id,
        endereco_origem: result.data.endereco_origem,
        endereco_destino: result.data.endereco_destino,
        data_desejada: result.data.data_desejada
          ? new Date(result.data.data_desejada)
          : null,
        itens: result.data.itens || [],
      },
    })

    return NextResponse.json(mudanca, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
