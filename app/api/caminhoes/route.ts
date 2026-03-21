import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { CAMINHOES_PADRAO } from "@/types"

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    return NextResponse.json(CAMINHOES_PADRAO)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
