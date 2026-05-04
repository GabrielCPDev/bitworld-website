import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe, Smartphone, Cog, Database, Cloud, Palette, Code2, Rocket } from "lucide-react";

export const metadata: Metadata = {
  title: "Servicos - Bitworld",
  description: "Desenvolvimento de software sob demanda. Aplicacoes web, mobile Android e iOS, automacao de processos e muito mais.",
};

const services = [
  {
    icon: Globe,
    title: "Desenvolvimento Web",
    description: "Criamos aplicacoes web modernas, responsivas e escalaveis utilizando as melhores tecnologias do mercado como React, Next.js, Node.js e muito mais.",
    features: ["Sites Institucionais", "Sistemas Web", "E-commerces", "Portais e Intranets"],
  },
  {
    icon: Smartphone,
    title: "Aplicativos Mobile",
    description: "Desenvolvimento de apps nativos e hibridos para Android e iOS, com foco em performance e experiencia do usuario.",
    features: ["Apps Nativos iOS", "Apps Nativos Android", "Apps Hibridos", "Progressive Web Apps"],
  },
  {
    icon: Cog,
    title: "Automacao de Processos",
    description: "Automatize tarefas repetitivas e integre sistemas para aumentar a produtividade da sua equipe.",
    features: ["RPA", "Integracoes de Sistemas", "Workflows Automatizados", "Chatbots e Assistentes"],
  },
  {
    icon: Database,
    title: "Banco de Dados",
    description: "Modelagem, otimizacao e migracao de bancos de dados relacionais e NoSQL.",
    features: ["Modelagem de Dados", "Otimizacao de Queries", "Migracao de Dados", "Backup e Recuperacao"],
  },
  {
    icon: Cloud,
    title: "Cloud e DevOps",
    description: "Infraestrutura em nuvem, CI/CD, containers e gerenciamento de ambientes.",
    features: ["AWS, Azure, GCP", "Docker e Kubernetes", "CI/CD Pipelines", "Monitoramento"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Design de interfaces intuitivas e atrativas que proporcionam a melhor experiencia aos usuarios.",
    features: ["Prototipacao", "Design de Interfaces", "Testes de Usabilidade", "Design Systems"],
  },
];

const process = [
  {
    step: "01",
    title: "Descoberta",
    description: "Entendemos profundamente suas necessidades, objetivos e desafios para propor a melhor solucao.",
  },
  {
    step: "02",
    title: "Planejamento",
    description: "Definimos escopo, cronograma, tecnologias e arquitetura da solucao proposta.",
  },
  {
    step: "03",
    title: "Desenvolvimento",
    description: "Construimos a solucao com metodologias ageis, entregas incrementais e comunicacao constante.",
  },
  {
    step: "04",
    title: "Entrega e Suporte",
    description: "Realizamos deploy, treinamento e oferecemos suporte continuo para garantir o sucesso do projeto.",
  },
];

export default function ServicosPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Servicos <span className="text-primary">On Demand</span>
          </h1>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
            Desenvolvemos solucoes tecnologicas personalizadas de acordo com as necessidades 
            especificas do seu negocio. Da ideia a implementacao, estamos com voce em cada etapa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <service.icon size={24} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Code2 size={14} className="text-secondary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-muted/30 border border-border rounded-2xl p-8 sm:p-12 mb-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Nosso <span className="text-secondary">Processo</span> de Trabalho
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Seguimos uma metodologia estruturada para garantir a qualidade e sucesso de cada projeto.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold text-xl">{item.step}</span>
                </div>
                <h3 className="text-foreground font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative bg-card border border-border rounded-2xl p-8 sm:p-12 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm font-medium mb-4">
                <Rocket size={16} />
                Vamos comecar?
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Tem um projeto em mente?
              </h2>
              <p className="text-muted-foreground max-w-xl">
                Entre em contato conosco para discutir sua ideia. Nossa equipe esta pronta para 
                transformar seu conceito em uma solucao tecnologica de sucesso.
              </p>
            </div>
            <Link
              href="/contato"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-medium transition-all hover:scale-105 flex items-center gap-2 whitespace-nowrap"
            >
              Solicitar Orcamento
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
