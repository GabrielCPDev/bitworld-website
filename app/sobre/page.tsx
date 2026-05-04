import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Eye, Award, Users, Lightbulb, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Sobre Nos - Bitworld",
  description: "Conheca a Bitworld, empresa especializada em automacao de processos e desenvolvimento de solucoes tecnologicas.",
};

const values = [
  {
    icon: Lightbulb,
    title: "Inovacao",
    description: "Buscamos constantemente novas tecnologias e metodologias para entregar solucoes de ponta.",
  },
  {
    icon: Award,
    title: "Excelencia",
    description: "Comprometimento com a qualidade em cada linha de codigo e cada entrega realizada.",
  },
  {
    icon: Users,
    title: "Colaboracao",
    description: "Trabalhamos em parceria com nossos clientes, construindo juntos as melhores solucoes.",
  },
  {
    icon: Heart,
    title: "Dedicacao",
    description: "Tratamos cada projeto com paixao e dedicacao, como se fosse nosso proprio negocio.",
  },
];

const stats = [
  { value: "50+", label: "Projetos Entregues" },
  { value: "30+", label: "Clientes Satisfeitos" },
  { value: "5+", label: "Anos de Experiencia" },
  { value: "99%", label: "Taxa de Satisfacao" },
];

export default function SobrePage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Sobre a <span className="text-primary">Bitworld</span>
          </h1>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
            Somos uma empresa especializada em automacao de processos por meio de digitalizacao, 
            criando solucoes tecnologicas que transformam a maneira como negocios operam.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="bg-card border border-border rounded-xl p-8">
            <div className="w-14 h-14 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
              <Target size={28} className="text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Nossa Missao</h2>
            <p className="text-muted-foreground leading-relaxed">
              Transformar processos empresariais por meio de solucoes tecnologicas inovadoras, 
              ajudando empresas de todos os portes a aumentar sua eficiencia, reduzir custos 
              e alcançar novos patamares de produtividade atraves da digitalizacao.
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-8">
            <div className="w-14 h-14 bg-secondary/20 rounded-lg flex items-center justify-center mb-6">
              <Eye size={28} className="text-secondary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Nossa Visao</h2>
            <p className="text-muted-foreground leading-relaxed">
              Ser referencia nacional em automacao de processos e desenvolvimento de solucoes 
              tecnologicas, reconhecida pela excelencia tecnica, inovacao constante e 
              pelo impacto positivo que geramos nos negocios de nossos clientes.
            </p>
          </div>
        </div>

        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Nossos <span className="text-secondary">Valores</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Os principios que guiam cada decisao e cada linha de codigo que escrevemos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary/50 transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <value.icon size={24} className="text-primary" />
                </div>
                <h3 className="text-foreground font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-muted/30 border border-border rounded-2xl p-8 sm:p-12 mb-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Nossa <span className="text-primary">Trajetoria</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 sm:p-12 mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 text-center">
            Nossa <span className="text-secondary">Historia</span>
          </h2>
          <div className="max-w-3xl mx-auto space-y-6 text-muted-foreground leading-relaxed">
            <p>
              A Bitworld nasceu da visao de que a tecnologia deve ser acessivel e transformadora 
              para empresas de todos os tamanhos. Fundada por profissionais apaixonados por 
              desenvolvimento de software e automacao de processos, a empresa surgiu com o 
              proposito de democratizar o acesso a solucoes tecnologicas de alta qualidade.
            </p>
            <p>
              Ao longo dos anos, construimos uma trajetoria solida, desenvolvendo desde pequenos 
              aplicativos ate sistemas corporativos complexos. Nossa experiencia abrange diversos 
              setores, incluindo varejo, saude, educacao, financeiro e logistica.
            </p>
            <p>
              Hoje, a Bitworld oferece tanto produtos SaaS prontos para uso quanto servicos de 
              desenvolvimento sob demanda, sempre com o compromisso de entregar solucoes que 
              realmente fazem a diferenca no dia a dia de nossos clientes.
            </p>
          </div>
        </div>

        <div className="relative bg-primary/10 border border-primary/30 rounded-2xl p-8 sm:p-12 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          
          <div className="relative text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Vamos construir algo incrivel juntos?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Estamos prontos para ouvir suas ideias e transformar desafios em solucoes tecnologicas.
            </p>
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-medium transition-all hover:scale-105"
            >
              Fale Conosco
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
