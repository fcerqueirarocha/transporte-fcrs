import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, ArrowRight, Truck } from "lucide-react"

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Truck className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl text-foreground">Transporte FCRS</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm">Entrar</Button>
            </Link>
            <Link href="/login">
              <Button size="sm" className="bg-primary text-primary-foreground">Começar grátis</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Preços</Badge>
            <h1 className="text-5xl font-extrabold mb-4">Simples e transparente</h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Comece grátis com 14 dias de trial completo. Sem cartão de crédito necessário.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <Card className="border-border">
              <CardHeader className="pb-2">
                <Badge variant="secondary" className="w-fit mb-2">Sempre grátis</Badge>
                <CardTitle className="text-2xl">FREE</CardTitle>
                <div className="mt-3">
                  <span className="text-5xl font-extrabold">R$ 0</span>
                  <span className="text-muted-foreground">/mês</span>
                </div>
                <p className="text-muted-foreground text-sm mt-2">
                  Para quem está começando
                </p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {[
                    { text: "1 mudança ativa", included: true },
                    { text: "Até 15 itens no canvas", included: true },
                    { text: "3 cotações por mudança", included: true },
                    { text: "Catálogo básico de itens", included: true },
                    { text: "Filtros avançados", included: false },
                    { text: "Cotações ilimitadas", included: false },
                    { text: "Suporte prioritário", included: false },
                  ].map((item) => (
                    <li key={item.text} className="flex items-center gap-2 text-sm">
                      <CheckCircle
                        className={`w-4 h-4 flex-shrink-0 ${item.included ? "text-primary" : "text-muted-foreground/30"}`}
                      />
                      <span className={item.included ? "" : "text-muted-foreground/50 line-through"}>
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href="/login">
                  <Button variant="outline" className="w-full">Começar grátis</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Trial/PRO Plan */}
            <Card className="border-primary shadow-2xl relative scale-105">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground px-4">Recomendado</Badge>
              </div>
              <CardHeader className="pb-2">
                <Badge className="w-fit mb-2 bg-accent/20 text-accent-foreground border-accent/30">14 dias grátis</Badge>
                <CardTitle className="text-2xl">TRIAL → PRO</CardTitle>
                <div className="mt-3">
                  <div className="text-lg text-muted-foreground line-through">R$ 29,90/mês</div>
                  <span className="text-5xl font-extrabold text-primary">Grátis</span>
                  <span className="text-muted-foreground"> por 14 dias</span>
                </div>
                <p className="text-muted-foreground text-sm mt-2">
                  Depois apenas R$ 29,90/mês
                </p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {[
                    "Mudanças ilimitadas",
                    "Itens ilimitados no canvas",
                    "Cotações ilimitadas",
                    "Filtros avançados completos",
                    "Catálogo completo 40+ itens",
                    "Comparação lado a lado",
                    "Resumo inteligente da carga",
                    "Suporte prioritário",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/login">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
                    Começar trial grátis
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <p className="text-center text-xs text-muted-foreground mt-3">
                  Sem cartão de crédito
                </p>
              </CardContent>
            </Card>

            {/* Enterprise */}
            <Card className="border-border">
              <CardHeader className="pb-2">
                <Badge className="w-fit mb-2 bg-primary/10 text-primary border-primary/20">Empresa</Badge>
                <CardTitle className="text-2xl">Enterprise</CardTitle>
                <div className="mt-3">
                  <span className="text-5xl font-extrabold">Custom</span>
                </div>
                <p className="text-muted-foreground text-sm mt-2">
                  Para empresas de mudança
                </p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {[
                    "Tudo do PRO",
                    "Múltiplos usuários",
                    "White-label disponível",
                    "API completa",
                    "SLA garantido",
                    "Onboarding dedicado",
                    "Gerente de conta",
                    "Integração personalizada",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Falar com vendas
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* FAQ */}
          <div className="mt-24 max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold text-center mb-12">Perguntas frequentes</h2>
            <div className="space-y-6">
              {[
                {
                  q: "Preciso de cartão de crédito para o trial?",
                  a: "Não! O trial de 14 dias é completamente gratuito e não requer cartão de crédito. Você só precisa de um e-mail.",
                },
                {
                  q: "O que acontece depois dos 14 dias?",
                  a: "Após o trial, sua conta é migrada automaticamente para o plano FREE com limitações. Para continuar com acesso completo, assine o plano PRO por R$ 29,90/mês.",
                },
                {
                  q: "Posso cancelar a qualquer momento?",
                  a: "Sim! Você pode cancelar sua assinatura quando quiser, sem multas ou burocracia. O acesso continua até o fim do período pago.",
                },
                {
                  q: "Como funciona o canvas interativo?",
                  a: "O canvas é uma representação visual do seu caminhão. Você arrasta os itens do catálogo para dentro do espaço do caminhão e pode ver em tempo real o percentual de ocupação e volume total.",
                },
              ].map((faq) => (
                <div key={faq.q} className="border border-border rounded-xl p-6">
                  <h3 className="font-semibold mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
