import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-card border border-border rounded-2xl p-8 sm:p-12 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

          <div className="relative text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
              Pronto para transformar sua empresa?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-lg">
              Entre em contato conosco e descubra como podemos ajudar a automatizar seus processos e criar solucoes tecnologicas sob medida.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contato"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-medium transition-all hover:scale-105 flex items-center gap-2"
              >
                Fale Conosco
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/servicos"
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                Conhecer nossos servicos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
