import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Cloud, BarChart3, FileText, Users, ShoppingCart, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "Produtos SaaS - Bitworld",
  description: "Conheca nossos produtos SaaS prontos para uso. Solucoes de gestao, automacao e produtividade para sua empresa.",
};

const products = [
  {
    name: "BitERP",
    description: "Sistema de gestao empresarial completo para pequenas e medias empresas. Controle financeiro, estoque, vendas e muito mais.",
    icon: BarChart3,
    features: [
      "Gestao financeira completa",
      "Controle de estoque",
      "Modulo de vendas",
      "Relatorios gerenciais",
      "Dashboard em tempo real",
    ],
    highlighted: true,
  },
  {
    name: "BitDocs",
    description: "Plataforma de gestao de documentos digitais com assinatura eletronica e workflow de aprovacao.",
    icon: FileText,
    features: [
      "Assinatura eletronica",
      "Workflow de aprovacao",
      "Armazenamento seguro",
      "Versionamento de arquivos",
      "Integracao com outros sistemas",
    ],
    highlighted: false,
  },
  {
    name: "BitCRM",
    description: "Sistema de gestao de relacionamento com clientes para potencializar suas vendas e atendimento.",
    icon: Users,
    features: [
      "Gestao de leads",
      "Funil de vendas",
      "Automacao de marketing",
      "Historico de interacoes",
      "Relatorios de performance",
    ],
    highlighted: false,
  },
  {
    name: "BitCommerce",
    description: "Plataforma completa de e-commerce para sua loja virtual com integracao de pagamentos e logistica.",
    icon: ShoppingCart,
    features: [
      "Catalogo de produtos",
      "Carrinho de compras",
      "Integracao com gateways",
      "Gestao de pedidos",
      "Multi-marketplace",
    ],
    highlighted: false,
  },
  {
    name: "BitAgenda",
    description: "Sistema de agendamento online para prestadores de servicos com lembretes automaticos.",
    icon: Calendar,
    features: [
      "Agenda online",
      "Lembretes automaticos",
      "Pagamento antecipado",
      "Gestao de equipe",
      "App para clientes",
    ],
    highlighted: false,
  },
  {
    name: "BitCloud",
    description: "Plataforma de armazenamento e compartilhamento de arquivos em nuvem para equipes.",
    icon: Cloud,
    features: [
      "Armazenamento ilimitado",
      "Compartilhamento seguro",
      "Sincronizacao automatica",
      "Controle de acesso",
      "Backup automatico",
    ],
    highlighted: false,
  },
];

export default function ProdutosPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Nossos <span className="text-primary">Produtos</span> SaaS
          </h1>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
            Solucoes prontas para uso desenvolvidas com as melhores tecnologias do mercado. 
            Escolha o plano ideal para sua empresa e comece a transformar seus processos hoje.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className={`bg-card border rounded-xl p-6 flex flex-col transition-all hover:-translate-y-1 ${
                product.highlighted ? "border-primary" : "border-border hover:border-primary/50"
              }`}
            >
              {product.highlighted && (
                <div className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full self-start mb-4">
                  Mais Popular
                </div>
              )}
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <product.icon size={24} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{product.name}</h3>
              <p className="text-muted-foreground mb-6 flex-grow">{product.description}</p>
              <ul className="space-y-2 mb-6">
                {product.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check size={16} className="text-secondary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/contato"
                className={`w-full py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                  product.highlighted
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                    : "bg-muted hover:bg-muted/80 text-foreground border border-border"
                }`}
              >
                Solicitar Demo
                <ArrowRight size={18} />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-muted/30 border border-border rounded-2xl p-8 sm:p-12">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Precisa de algo <span className="text-secondary">personalizado</span>?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Alem dos nossos produtos prontos, desenvolvemos solucoes sob medida para atender 
              necessidades especificas do seu negocio. Entre em contato para um orcamento personalizado.
            </p>
            <Link
              href="/servicos"
              className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Conhecer Servicos On Demand
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
