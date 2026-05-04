import Link from "next/link";
import { ArrowRight, Zap, Code, Smartphone } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-muted/50 border border-border rounded-full px-4 py-2 mb-8">
          <Zap size={16} className="text-secondary" />
          <span className="text-sm text-muted-foreground">Transformando processos em solucoes digitais</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
          Automacao de Processos
          <br />
          <span className="text-primary">por meio de </span>
          <span className="text-secondary">Digitalizacao</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed text-pretty">
          Criamos solucoes tecnologicas personalizadas que transformam a maneira como sua empresa opera. 
          De softwares SaaS a aplicacoes mobile, levamos sua ideia do conceito a realidade.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            href="/contato"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-medium transition-all hover:scale-105 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            Solicitar Orcamento
            <ArrowRight size={20} />
          </Link>
          <Link
            href="/produtos"
            className="bg-muted hover:bg-muted/80 text-foreground px-8 py-4 rounded-lg font-medium transition-all hover:scale-105 border border-border w-full sm:w-auto text-center"
          >
            Conhecer Produtos
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-card/50 border border-border rounded-xl p-6 backdrop-blur-sm">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Code size={24} className="text-primary" />
            </div>
            <h3 className="text-foreground font-semibold mb-2">Aplicacoes Web</h3>
            <p className="text-muted-foreground text-sm">Sistemas robustos e escalaveis para sua empresa</p>
          </div>

          <div className="bg-card/50 border border-border rounded-xl p-6 backdrop-blur-sm">
            <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Smartphone size={24} className="text-secondary" />
            </div>
            <h3 className="text-foreground font-semibold mb-2">Apps Mobile</h3>
            <p className="text-muted-foreground text-sm">Android e iOS nativos e hibridos</p>
          </div>

          <div className="bg-card/50 border border-border rounded-xl p-6 backdrop-blur-sm">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Zap size={24} className="text-primary" />
            </div>
            <h3 className="text-foreground font-semibold mb-2">Automacao</h3>
            <p className="text-muted-foreground text-sm">Processos otimizados e integrados</p>
          </div>
        </div>
      </div>
    </section>
  );
}
