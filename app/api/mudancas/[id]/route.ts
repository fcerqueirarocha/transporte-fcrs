import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { mudancaSchema } from "@/lib/validations"
import { PLAN_LIMITS } from "@/lib/subscription"

type Params = { params: Promise<{ id: string }> }

export async function GET(_: NextRequest, { params }: Params) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const user = await db.user.findUnique({ where: { email: session.user.email } })
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 })

    const mudanca = await db.mudanca.findUnique({
      where: { id, userId: user.id },
      include: {
        cotacoes: { include: { transportadora: true } },
        cargaLayouts: true,
      },
    })

    if (!mudanca) return NextResponse.json({ error: "Not found" }, { status: 404 })

    return NextResponse.json(mudanca)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: Params) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const user = await db.user.findUnique({ where: { email: session.user.email } })
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 })

    const mudanca = await db.mudanca.findUnique({
      where: { id, userId: user.id },
    })
    if (!mudanca) return NextResponse.json({ error: "Not found" }, { status: 404 })

    const body = await request.json()
    const limits = PLAN_LIMITS[user.plan]

    // Check item limits
    if (body.itens && limits.maxItensCanvas !== Infinity) {
      const totalItens = (body.itens as Array<{ quantidade: number }>)
        .reduce((sum, i) => sum + (i.quantidade || 1), 0)
      if (totalItens > limits.maxItensCanvas) {
        return NextResponse.json(
          { error: `Limite de ${limits.maxItensCanvas} itens atingido. Faça upgrade para PRO.` },
          { status: 403 }
        )
      }
    }

    const updated = await db.mudanca.update({
      where: { id },
      data: {
        ...(body.endereco_origem && { endereco_origem: body.endereco_origem }),
        ...(body.endereco_destino && { endereco_destino: body.endereco_destino }),
        ...(body.data_desejada !== undefined && {
          data_desejada: body.data_desejada ? new Date(body.data_desejada) : null,
        }),
        ...(body.itens !== undefined && { itens: body.itens }),
        ...(body.caminhao_id !== undefined && { caminhao_id: body.caminhao_id }),
        ...(body.status && { status: body.status }),
      },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(_: NextRequest, { params }: Params) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const user = await db.user.findUnique({ where: { email: session.user.email } })
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 })

    await db.mudanca.delete({ where: { id, userId: user.id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
