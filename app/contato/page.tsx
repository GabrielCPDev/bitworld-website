import { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Fale Conosco - Bitworld",
  description: "Entre em contato com a Bitworld. Estamos prontos para ajudar com seu projeto de automacao e desenvolvimento de software.",
};

const contactInfo = [
  {
    icon: Mail,
    title: "E-mail",
    content: "contato@bitworld.com.br",
    description: "Responderemos em ate 24 horas",
  },
  {
    icon: Phone,
    title: "Telefone",
    content: "(11) 99999-9999",
    description: "Segunda a sexta, 9h as 18h",
  },
  {
    icon: MapPin,
    title: "Endereco",
    content: "Sao Paulo, SP - Brasil",
    description: "Atendimento presencial com agendamento",
  },
  {
    icon: Clock,
    title: "Horario de Atendimento",
    content: "Segunda a Sexta",
    description: "Das 9h as 18h",
  },
];

export default function ContatoPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Fale <span className="text-primary">Conosco</span>
          </h1>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
            Tem um projeto em mente ou quer saber mais sobre nossos servicos? 
            Entre em contato e nossa equipe respondera o mais breve possivel.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-foreground mb-6">Envie sua mensagem</h2>
              <ContactForm />
            </div>
          </div>

          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <info.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-foreground font-semibold mb-1">{info.title}</h3>
                    <p className="text-foreground">{info.content}</p>
                    <p className="text-muted-foreground text-sm mt-1">{info.description}</p>
                  </div>
                </div>
              </div>
            ))}

            <a
              href="https://wa.me/5511999999999?text=Ola!%20Gostaria%20de%20saber%20mais%20sobre%20os%20servicos%20da%20Bitworld."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20BA5C] text-white rounded-xl p-6 flex items-center gap-4 transition-colors"
            >
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <MessageCircle size={20} fill="white" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">WhatsApp</h3>
                <p className="text-white/90 text-sm">Atendimento rapido e direto</p>
              </div>
            </a>
          </div>
        </div>

        <div className="mt-20 bg-muted/30 border border-border rounded-2xl p-8 sm:p-12">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Perguntas <span className="text-secondary">Frequentes</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Algumas das duvidas mais comuns sobre nossos servicos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-foreground font-semibold mb-2">Qual o prazo medio de entrega?</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                O prazo varia de acordo com a complexidade do projeto. Projetos simples podem 
                ser entregues em 2-4 semanas, enquanto sistemas mais complexos podem levar 
                3-6 meses.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-foreground font-semibold mb-2">Voces oferecem suporte apos a entrega?</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Sim! Oferecemos planos de suporte e manutencao para garantir que sua 
                solucao continue funcionando perfeitamente apos a entrega.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-foreground font-semibold mb-2">Como funciona o orcamento?</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Apos entender suas necessidades, elaboramos uma proposta detalhada com 
                escopo, prazo e valores. O orcamento e gratuito e sem compromisso.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-foreground font-semibold mb-2">Trabalham com quais tecnologias?</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Trabalhamos com as principais tecnologias do mercado: React, Next.js, 
                Node.js, React Native, Flutter, Python, AWS, entre outras.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
