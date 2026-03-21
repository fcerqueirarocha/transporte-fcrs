import { auth } from "@/lib/auth"
import { redirect, notFound } from "next/navigation"
import { db } from "@/lib/db"
import { CotacoesClient } from "@/components/cotacoes/CotacoesClient"

export default async function CotacoesPage({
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
    include: {
      cotacoes: {
        include: { transportadora: true },
        orderBy: { preco_centavos: "asc" },
      },
    },
  })

  if (!mudanca) notFound()

  return (
    <CotacoesClient
      mudancaId={mudanca.id}
      cotacoes={mudanca.cotacoes}
      userPlan={user.plan}
    />
  )
}
