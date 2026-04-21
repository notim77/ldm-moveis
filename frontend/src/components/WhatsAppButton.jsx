import React from 'react';
import { MessageCircle } from 'lucide-react';
import { STORE } from '../mock';

const WhatsAppButton = () => {
  const wa = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent('Olá! Vim do site LDM Móveis e gostaria de fazer um orçamento.')}`;
  return (
    <a
      href={wa}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#25d366] hover:bg-[#1fb957] text-white rounded-full shadow-lg pl-4 pr-5 py-3 font-semibold text-sm transition-transform hover:scale-105"
      aria-label="Fale no WhatsApp"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white/30 animate-ping"></span>
        <MessageCircle size={18} />
      </span>
      <span className="hidden sm:inline">Fale Conosco</span>
    </a>
  );
};

export default WhatsAppButton;
