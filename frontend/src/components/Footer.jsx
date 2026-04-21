import React from 'react';
import { MessageCircle, Mail, MapPin, Phone, Facebook, Instagram, Youtube } from 'lucide-react';
import { STORE } from '../mock';

const Footer = () => {
  const wa = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent('Olá! Vim do site LDM Móveis.')}`;

  return (
    <footer id="contato" className="bg-[#0b2038] text-white pt-14">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8 pb-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-11 h-11 rounded-md bg-[#f6c34a] text-[#0e2a47] grid place-items-center font-black">LDM</div>
            <div>
              <div className="font-bold">{STORE.name}</div>
              <div className="text-xs text-white/60">{STORE.tagline}</div>
            </div>
          </div>
          <p className="text-sm text-white/70 leading-relaxed">
            Sua referência em móveis para escritório e residenciais. Qualidade, design e atendimento personalizado.
          </p>
          <div className="flex gap-2 mt-4">
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#f6c34a] hover:text-[#0e2a47] grid place-items-center transition-colors"><Facebook size={16} /></a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#f6c34a] hover:text-[#0e2a47] grid place-items-center transition-colors"><Instagram size={16} /></a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#f6c34a] hover:text-[#0e2a47] grid place-items-center transition-colors"><Youtube size={16} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-[#f6c34a]">Categorias</h4>
          <ul className="space-y-2 text-sm text-white/75">
            <li><a href="#escritorio" className="hover:text-[#f6c34a]">Móveis para Escritório</a></li>
            <li><a href="#corporativas" className="hover:text-[#f6c34a]">Cadeiras Corporativas</a></li>
            <li><a href="#residencial" className="hover:text-[#f6c34a]">Residencial</a></li>
            <li><a href="#tela" className="hover:text-[#f6c34a]">Cadeiras em Tela</a></li>
            <li><a href="#cadeiras-residenciais" className="hover:text-[#f6c34a]">Cadeiras Residenciais</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-[#f6c34a]">Institucional</h4>
          <ul className="space-y-2 text-sm text-white/75">
            <li><a href="#" className="hover:text-[#f6c34a]">Sobre Nós</a></li>
            <li><a href="#" className="hover:text-[#f6c34a]">Política de Troca</a></li>
            <li><a href="#" className="hover:text-[#f6c34a]">Política de Privacidade</a></li>
            <li><a href="#" className="hover:text-[#f6c34a]">Frete e Entrega</a></li>
            <li><a href="#" className="hover:text-[#f6c34a]">Fale Conosco</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-[#f6c34a]">Contato</h4>
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex items-start gap-2"><Phone size={16} className="mt-0.5 shrink-0 text-[#f6c34a]" /> <span>{STORE.whatsappDisplay}</span></li>
            <li className="flex items-start gap-2"><Mail size={16} className="mt-0.5 shrink-0 text-[#f6c34a]" /> <a href={`mailto:${STORE.email}`} className="hover:text-[#f6c34a] break-all">{STORE.email}</a></li>
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-[#f6c34a]" /> <span>{STORE.address}</span></li>
          </ul>
          <a href={wa} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 bg-[#25d366] hover:bg-[#1fb957] text-white rounded-full px-5 py-2.5 text-sm font-semibold">
            <MessageCircle size={16} /> Falar no WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 text-xs text-white/50 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} {STORE.name}. Todos os direitos reservados.</span>
          <span>CNPJ em breve · Desenvolvido com atenção aos detalhes</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
