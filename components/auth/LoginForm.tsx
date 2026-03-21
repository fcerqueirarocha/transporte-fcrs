"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Chrome, Mail, Loader2 } from "lucide-react"
import { toast } from "sonner"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [isLoadingGoogle, setIsLoadingGoogle] = useState(false)
  const [isLoadingEmail, setIsLoadingEmail] = useState(false)
  const [emailSent, setEmailSent] = useState(false)

  const handleGoogleLogin = async () => {
    try {
      setIsLoadingGoogle(true)
      await signIn("google", { callbackUrl: "/dashboard" })
    } catch {
      toast.error("Erro ao entrar com Google. Tente novamente.")
    } finally {
      setIsLoadingGoogle(false)
    }
  }

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) {
      toast.error("Digite seu e-mail")
      return
    }

    try {
      setIsLoadingEmail(true)
      const result = await signIn("resend", {
        email,
        redirect: false,
        callbackUrl: "/dashboard",
      })

      if (result?.error) {
        toast.error("Erro ao enviar e-mail. Tente novamente.")
      } else {
        setEmailSent(true)
        toast.success("E-mail enviado! Verifique sua caixa de entrada.")
      }
    } catch {
      toast.error("Erro ao enviar e-mail. Tente novamente.")
    } finally {
      setIsLoadingEmail(false)
    }
  }

  if (emailSent) {
    return (
      <Card className="border-border shadow-lg">
        <CardContent className="pt-8 pb-6 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-xl font-bold mb-2">Verifique seu e-mail</h2>
          <p className="text-muted-foreground text-sm mb-4">
            Enviamos um link de acesso para <strong>{email}</strong>.
            Clique no link para entrar.
          </p>
          <Button
            variant="ghost"
            className="text-primary"
            onClick={() => setEmailSent(false)}
          >
            Usar outro e-mail
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="text-center text-lg">Entrar ou cadastrar</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Google Sign In */}
        <Button
          variant="outline"
          className="w-full border-border hover:border-primary hover:text-primary transition-colors"
          onClick={handleGoogleLogin}
          disabled={isLoadingGoogle}
        >
          {isLoadingGoogle ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Chrome className="mr-2 h-4 w-4" />
          )}
          Continuar com Google
        </Button>

        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-muted-foreground text-xs">ou</span>
          <Separator className="flex-1" />
        </div>

        {/* Email Sign In */}
        <form onSubmit={handleEmailLogin} className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-sm font-medium">
              E-mail
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-input focus:border-primary"
              disabled={isLoadingEmail}
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            disabled={isLoadingEmail}
          >
            {isLoadingEmail ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Mail className="mr-2 h-4 w-4" />
            )}
            Entrar com e-mail
          </Button>
        </form>

        <p className="text-center text-muted-foreground text-xs">
          Novo por aqui? Sua conta será criada automaticamente com{" "}
          <span className="text-primary font-medium">14 dias grátis</span>.
        </p>
      </CardContent>
    </Card>
  )
}
