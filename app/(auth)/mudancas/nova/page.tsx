"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Loader2, MapPin, Calendar } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import { mudancaSchema } from "@/lib/validations"

export default function NovaMudancaPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [form, setForm] = useState({
    endereco_origem: "",
    endereco_destino: "",
    data_desejada: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const result = mudancaSchema.safeParse({
      ...form,
      data_desejada: form.data_desejada || null,
    })

    if (!result.success) {
      const firstError = result.error.issues[0]
      toast.error(firstError.message)
      return
    }

    try {
      setIsLoading(true)
      const response = await fetch("/api/mudancas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Erro ao criar mudança")
      }

      const mudanca = await response.json()
      toast.success("Mudança criada com sucesso!")
      router.push(`/mudancas/${mudanca.id}`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao criar mudança")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/mudancas">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-foreground">Nova Mudança</h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            Preencha os dados básicos para começar
          </p>
        </div>
      </div>

      {/* Form */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-lg">Informações da Mudança</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="origem" className="font-medium">
                <MapPin className="w-4 h-4 inline mr-1.5 text-muted-foreground" />
                Endereço de Origem
              </Label>
              <Input
                id="origem"
                placeholder="Ex: Rua das Flores, 123 — Porto Alegre, RS"
                value={form.endereco_origem}
                onChange={(e) => setForm((prev) => ({ ...prev, endereco_origem: e.target.value }))}
                disabled={isLoading}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="destino" className="font-medium">
                <MapPin className="w-4 h-4 inline mr-1.5 text-muted-foreground" />
                Endereço de Destino
              </Label>
              <Input
                id="destino"
                placeholder="Ex: Av. Ipiranga, 456 — Porto Alegre, RS"
                value={form.endereco_destino}
                onChange={(e) => setForm((prev) => ({ ...prev, endereco_destino: e.target.value }))}
                disabled={isLoading}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="data" className="font-medium">
                <Calendar className="w-4 h-4 inline mr-1.5 text-muted-foreground" />
                Data Desejada
                <span className="text-muted-foreground font-normal ml-1">(opcional)</span>
              </Label>
              <Input
                id="data"
                type="date"
                value={form.data_desejada}
                onChange={(e) => setForm((prev) => ({ ...prev, data_desejada: e.target.value }))}
                disabled={isLoading}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Link href="/mudancas" className="flex-1">
                <Button type="button" variant="outline" className="w-full" disabled={isLoading}>
                  Cancelar
                </Button>
              </Link>
              <Button
                type="submit"
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Criando...
                  </>
                ) : (
                  "Criar Mudança"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Info */}
      <Card className="border-border bg-primary/5">
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Próximo passo:</strong> Após criar a mudança, você poderá acessar o
            canvas interativo para adicionar seus itens e escolher o caminhão ideal.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
