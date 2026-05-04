import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">B</span>
              </div>
              <span className="text-xl font-bold text-foreground">
                bit<span className="text-secondary">world</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Especialistas em automacao de processos e solucoes tecnologicas personalizadas.
            </p>
          </div>

          <div>
            <h3 className="text-foreground font-semibold mb-4">Links Rapidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/produtos" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                  Produtos
                </Link>
              </li>
              <li>
                <Link href="/servicos" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                  Servicos
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                  Sobre Nos
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-semibold mb-4">Servicos</h3>
            <ul className="space-y-2">
              <li className="text-muted-foreground text-sm">Desenvolvimento Web</li>
              <li className="text-muted-foreground text-sm">Apps Mobile</li>
              <li className="text-muted-foreground text-sm">Solucoes SaaS</li>
              <li className="text-muted-foreground text-sm">Automacao de Processos</li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Mail size={16} className="text-primary" />
                contato@bitworld.com.br
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Phone size={16} className="text-primary" />
                (11) 99999-9999
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin size={16} className="text-primary" />
                Sao Paulo, SP - Brasil
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            2024 Bitworld. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Politica de Privacidade
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
