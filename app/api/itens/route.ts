import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { ITENS_CATALOGO } from "@/types"

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const categoria = searchParams.get("categoria")
    const search = searchParams.get("search")

    let items = ITENS_CATALOGO

    if (categoria) {
      items = items.filter((item) => item.categoria === categoria)
    }

    if (search) {
      const q = search.toLowerCase()
      items = items.filter((item) =>
        item.nome.toLowerCase().includes(q) ||
        item.categoria.toLowerCase().includes(q)
      )
    }

    return NextResponse.json(items)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
