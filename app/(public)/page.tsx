import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Truck,
  Package,
  Star,
  ArrowRight,
  CheckCircle,
  BarChart3,
  Filter,
  Layout,
  Shield,
  Zap,
  Users,
} from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Truck className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl text-foreground">Transporte FCRS</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Recursos
            </Link>
            <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Preços
            </Link>
            <Link href="/login" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Entrar
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm">Entrar</Button>
            </Link>
            <Link href="/login">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Começar grátis
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
          </div>
          <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4 bg-accent/20 text-accent border-accent/30 hover:bg-accent/30">
                14 dias grátis — sem cartão
              </Badge>
              <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                Melhor e mais
                <span className="text-accent"> rápida</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-primary-foreground/80 font-medium">
                Melhor que todas
              </p>
              <p className="text-lg text-primary-foreground/70 mb-10 max-w-xl mx-auto">
                Monte visualmente sua mudança, compare transportadoras e receba cotações instantâneas.
                A plataforma mais completa para organizar sua mudança.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/login">
                  <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-lg px-8">
                    Começar grátis
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="#features">
                  <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8">
                    Ver recursos
                  </Button>
                </Link>
              </div>
              <p className="mt-6 text-sm text-primary-foreground/50">
                Sem cartão de crédito. 14 dias de trial completo.
              </p>
            </div>

            {/* Mock dashboard preview */}
            <div className="mt-16 max-w-4xl mx-auto">
              <div className="bg-background/10 backdrop-blur rounded-2xl border border-primary-foreground/20 p-4 shadow-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 bg-background/5 rounded-xl p-4 h-48 flex flex-col gap-2">
                    <p className="text-primary-foreground/60 text-xs font-medium">Canvas de Carga</p>
                    <div className="flex-1 border-2 border-dashed border-primary-foreground/20 rounded-lg flex items-center justify-center">
                      <div className="grid grid-cols-4 gap-2 p-4">
                        {["📦", "🛋️", "🛏️", "❄️", "📺", "🪑", "📦", "🧊"].map((icon, i) => (
                          <div key={i} className="w-8 h-8 bg-accent/20 rounded flex items-center justify-center text-sm">
                            {icon}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="bg-background/5 rounded-xl p-3">
                      <p className="text-primary-foreground/60 text-xs mb-2">Ocupação</p>
                      <div className="text-2xl font-bold text-accent">68%</div>
                      <div className="mt-1 h-1.5 bg-primary-foreground/20 rounded-full">
                        <div className="h-full w-[68%] bg-accent rounded-full" />
                      </div>
                    </div>
                    <div className="bg-background/5 rounded-xl p-3">
                      <p className="text-primary-foreground/60 text-xs mb-1">Cotações</p>
                      <div className="text-xl font-bold">3 encontradas</div>
                      <p className="text-accent text-xs">a partir de R$ 450</p>
                    </div>
                    <div className="bg-background/5 rounded-xl p-3">
                      <p className="text-primary-foreground/60 text-xs mb-1">Volume Total</p>
                      <div className="text-xl font-bold">8.5 m³</div>
                      <p className="text-primary-foreground/50 text-xs">HR recomendado</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-secondary/50 border-y border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "40+", label: "Itens no catálogo" },
                { value: "4", label: "Tamanhos de caminhão" },
                { value: "100%", label: "Visual e interativo" },
                { value: "14 dias", label: "Trial gratuito" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-extrabold text-primary">{stat.value}</div>
                  <div className="text-muted-foreground text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Recursos</Badge>
              <h2 className="text-4xl font-extrabold text-foreground mb-4">
                Tudo que você precisa para sua mudança
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                A plataforma mais completa para planejar, organizar e executar sua mudança com eficiência.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Layout,
                  title: "Canvas de carga interativo",
                  description: "Arraste ícones de móveis para dentro de um container virtual. Cada item tem dimensão proporcional real e encaixa visualmente no espaço disponível.",
                  color: "bg-primary/10 text-primary",
                },
                {
                  icon: Truck,
                  title: "Seletor de caminhão",
                  description: "Compare visualmente 4 tamanhos (Fiorino, HR, 3/4, Baú) com barra de ocupação em tempo real conforme você adiciona itens ao canvas.",
                  color: "bg-accent/20 text-accent-foreground",
                },
                {
                  icon: Filter,
                  title: "Filtros de cotação",
                  description: "Filtre transportadoras por preço, nota de avaliação, data disponível, seguro incluso e tipo de veículo. Compare lado a lado em cards.",
                  color: "bg-primary/10 text-primary",
                },
                {
                  icon: Package,
                  title: "Catálogo visual de itens",
                  description: "Biblioteca com 40+ ícones categorizados (quarto, cozinha, sala, escritório, caixas P/M/G) com peso e volume pré-estimados e editáveis.",
                  color: "bg-accent/20 text-accent-foreground",
                },
                {
                  icon: BarChart3,
                  title: "Resumo inteligente da carga",
                  description: "Painel com volume total (m³), peso estimado, percentual de ocupação do caminhão selecionado e alerta se estiver acima da capacidade.",
                  color: "bg-primary/10 text-primary",
                },
                {
                  icon: Shield,
                  title: "Seguro incluso",
                  description: "Filtre transportadoras que oferecem seguro incluso na cotação. Proteja seus bens durante o transporte com cobertura garantida.",
                  color: "bg-accent/20 text-accent-foreground",
                },
              ].map((feature) => (
                <Card key={feature.title} className="border-border hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${feature.color}`}>
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Como funciona</Badge>
              <h2 className="text-4xl font-extrabold mb-4">3 passos simples</h2>
              <p className="text-muted-foreground text-lg">Do planejamento à cotação em minutos</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                {
                  step: "1",
                  title: "Monte sua mudança",
                  description: "Use o canvas interativo para arrastar e soltar seus móveis e itens. Veja em tempo real o espaço ocupado.",
                  icon: Layout,
                },
                {
                  step: "2",
                  title: "Escolha o caminhão",
                  description: "Com base no volume, o sistema sugere o caminhão ideal. Compare 4 tamanhos e veja a ocupação percentual.",
                  icon: Truck,
                },
                {
                  step: "3",
                  title: "Compare cotações",
                  description: "Receba cotações de transportadoras verificadas. Filtre, compare e escolha a melhor opção para você.",
                  icon: Star,
                },
              ].map((step, i) => (
                <div key={step.step} className="relative text-center">
                  {i < 2 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent -translate-x-8 z-0" />
                  )}
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-extrabold shadow-lg">
                      {step.step}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Preços</Badge>
              <h2 className="text-4xl font-extrabold mb-4">Simples e transparente</h2>
              <p className="text-muted-foreground text-lg">Comece grátis, assine quando precisar</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {/* Free Plan */}
              <Card className="border-border">
                <CardHeader className="pb-2">
                  <Badge variant="secondary" className="w-fit mb-2">Grátis</Badge>
                  <CardTitle className="text-2xl">FREE</CardTitle>
                  <div className="mt-2">
                    <span className="text-4xl font-extrabold">R$ 0</span>
                    <span className="text-muted-foreground">/mês</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {[
                      "1 mudança ativa",
                      "Até 15 itens no canvas",
                      "3 cotações por mudança",
                      "Catálogo básico de itens",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/login">
                    <Button variant="outline" className="w-full">Começar grátis</Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Trial Plan */}
              <Card className="border-primary shadow-xl relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">Mais popular</Badge>
                </div>
                <CardHeader className="pb-2">
                  <Badge className="w-fit mb-2 bg-accent/20 text-accent-foreground border-accent/30">14 dias grátis</Badge>
                  <CardTitle className="text-2xl">TRIAL</CardTitle>
                  <div className="mt-2">
                    <span className="text-4xl font-extrabold text-primary">Grátis</span>
                    <span className="text-muted-foreground"> por 14 dias</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {[
                      "Mudanças ilimitadas",
                      "Itens ilimitados no canvas",
                      "Cotações ilimitadas",
                      "Filtros avançados",
                      "Catálogo completo 40+ itens",
                      "Comparação lado a lado",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/login">
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                      Começar trial grátis
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* PRO Plan */}
              <Card className="border-border">
                <CardHeader className="pb-2">
                  <Badge className="w-fit mb-2 bg-primary/10 text-primary border-primary/20">Profissional</Badge>
                  <CardTitle className="text-2xl">PRO</CardTitle>
                  <div className="mt-2">
                    <span className="text-4xl font-extrabold">R$ 29,90</span>
                    <span className="text-muted-foreground">/mês</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {[
                      "Tudo do TRIAL",
                      "Suporte prioritário",
                      "Exportar resumo em PDF",
                      "Histórico de mudanças",
                      "API de integração",
                      "Sem anúncios",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/login">
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                      Assinar PRO
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Depoimentos</Badge>
              <h2 className="text-4xl font-extrabold mb-4">O que nossos clientes dizem</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                {
                  name: "Ana Silva",
                  city: "Porto Alegre, RS",
                  text: "Incrível! Consegui organizar toda a minha mudança em 30 minutos e economizei R$ 800 comparando transportadoras.",
                  rating: 5,
                },
                {
                  name: "Carlos Mendes",
                  city: "Caxias do Sul, RS",
                  text: "O canvas interativo é sensacional. Nunca imaginei poder visualizar exatamente como meus móveis iriam caber no caminhão.",
                  rating: 5,
                },
                {
                  name: "Mariana Costa",
                  city: "Santa Maria, RS",
                  text: "Plataforma excepcional. Os filtros de cotação me ajudaram a encontrar uma transportadora com seguro incluso no meu orçamento.",
                  rating: 5,
                },
              ].map((testimonial) => (
                <Card key={testimonial.name} className="border-border">
                  <CardContent className="pt-6">
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                    <div>
                      <div className="font-semibold text-sm">{testimonial.name}</div>
                      <div className="text-muted-foreground text-xs">{testimonial.city}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-extrabold mb-4">
              Pronto para sua mudança?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Comece grátis hoje. 14 dias de trial completo, sem cartão de crédito.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/login">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-lg px-10">
                  Começar agora — é grátis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
            <div className="flex items-center justify-center gap-6 mt-10 text-primary-foreground/60 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Sem cartão de crédito</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                <span>Ativo em segundos</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Cancele quando quiser</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Truck className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-lg">Transporte FCRS</span>
              </div>
              <p className="text-background/60 text-sm">
                A melhor plataforma para organizar sua mudança. Rápida, visual e eficiente.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Produto</h4>
              <ul className="space-y-2 text-background/60 text-sm">
                <li><Link href="#features" className="hover:text-background transition-colors">Recursos</Link></li>
                <li><Link href="/pricing" className="hover:text-background transition-colors">Preços</Link></li>
                <li><Link href="/login" className="hover:text-background transition-colors">Entrar</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-background/60 text-sm">
                <li><Link href="#" className="hover:text-background transition-colors">Termos de uso</Link></li>
                <li><Link href="#" className="hover:text-background transition-colors">Privacidade</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Contato</h4>
              <ul className="space-y-2 text-background/60 text-sm">
                <li>suporte@transportefcrs.com.br</li>
                <li>Porto Alegre, RS</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/10 pt-8 text-center text-background/40 text-sm">
            © 2026 Transporte FCRS. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}
