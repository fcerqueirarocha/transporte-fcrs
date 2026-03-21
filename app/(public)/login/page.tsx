import { Truck, Mail, Chrome } from "lucide-react"
import Link from "next/link"
import { LoginForm } from "@/components/auth/LoginForm"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/10 flex flex-col">
      {/* Header */}
      <header className="p-4">
        <Link href="/" className="flex items-center gap-2 w-fit">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Truck className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg text-foreground">Transporte FCRS</span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/30">
              <Truck className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-extrabold text-foreground mb-2">
              Bem-vindo de volta
            </h1>
            <p className="text-muted-foreground">
              Entre na sua conta ou crie uma nova gratuitamente
            </p>
          </div>

          <LoginForm />

          <p className="text-center text-muted-foreground text-xs mt-6">
            Ao entrar, você concorda com nossos{" "}
            <Link href="#" className="text-primary hover:underline">Termos de Uso</Link>
            {" "}e{" "}
            <Link href="#" className="text-primary hover:underline">Política de Privacidade</Link>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-muted-foreground text-xs">
        © 2026 Transporte FCRS. Todos os direitos reservados.
      </footer>
    </div>
  )
}
