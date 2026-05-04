"use client";

import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const whatsappNumber = "5511999999999";
  const message = encodeURIComponent("Ola! Gostaria de saber mais sobre os servicos da Bitworld.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BA5C] text-white p-4 rounded-full shadow-lg transition-all hover:scale-110 flex items-center justify-center"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <MessageCircle size={28} fill="white" />
    </a>
  );
}
