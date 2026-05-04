import { CheckCircle, Layers, Shield, Clock, Users, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Solucoes Sob Medida",
    description: "Desenvolvemos sistemas personalizados de acordo com as necessidades especificas do seu negocio.",
  },
  {
    icon: Shield,
    title: "Seguranca em Primeiro Lugar",
    description: "Aplicamos as melhores praticas de seguranca em todos os nossos projetos.",
  },
  {
    icon: Clock,
    title: "Entrega no Prazo",
    description: "Comprometimento com cronogramas e entregas pontuais em todas as etapas.",
  },
  {
    icon: Users,
    title: "Suporte Dedicado",
    description: "Equipe especializada pronta para auxiliar em todas as suas necessidades.",
  },
  {
    icon: TrendingUp,
    title: "Escalabilidade",
    description: "Sistemas preparados para crescer junto com o seu negocio.",
  },
  {
    icon: CheckCircle,
    title: "Qualidade Garantida",
    description: "Processos rigorosos de qualidade e testes em todas as entregas.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Por que escolher a <span className="text-primary">Bitworld</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Combinamos experiencia tecnica com foco em resultados para entregar solucoes que realmente fazem a diferenca.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <feature.icon size={24} className="text-primary" />
              </div>
              <h3 className="text-foreground font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
