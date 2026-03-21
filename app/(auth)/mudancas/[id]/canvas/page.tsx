import { auth } from "@/lib/auth"
import { redirect, notFound } from "next/navigation"
import { db } from "@/lib/db"
import { CargoCanvas } from "@/components/canvas/CargoCanvas"

export default async function CanvasPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await auth()
  if (!session?.user?.email) redirect("/login")

  const { id } = await params

  const user = await db.user.findUnique({ where: { email: session.user.email } })
  if (!user) redirect("/login")

  const mudanca = await db.mudanca.findUnique({
    where: { id, userId: user.id },
  })

  if (!mudanca) notFound()

  const cargaLayout = await db.cargaLayout.findFirst({
    where: { mudancaId: mudanca.id },
  })

  return (
    <div className="h-full flex flex-col">
      <CargoCanvas
        mudancaId={mudanca.id}
        initialItens={mudanca.itens as Array<{ item_id: string; quantidade: number }>}
        initialCaminhaoId={mudanca.caminhao_id || undefined}
        initialLayout={cargaLayout?.itens_posicionados as Array<{ item_id: string; x: number; y: number; rotacao: number }> || []}
        userPlan={user.plan}
      />
    </div>
  )
}
