import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Mail, MapPin, Phone, Facebook, Instagram, Youtube } from 'lucide-react';
import { STORE } from '../mock';
import { waLink } from '../lib/utils-ldm';

const Footer = () => {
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
          <p className="text-sm text-white/70 leading-relaxed">Sua referência em móveis para escritório e residenciais. Qualidade, design e atendimento personalizado.</p>
          <div className="flex gap-2 mt-4">
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#f6c34a] hover:text-[#0e2a47] grid place-items-center transition-colors"><Facebook size={16} /></a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#f6c34a] hover:text-[#0e2a47] grid place-items-center transition-colors"><Instagram size={16} /></a>
            <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#f6c34a] hover:text-[#0e2a47] grid place-items-center transition-colors"><Youtube size={16} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-[#f6c34a]">Navegação</h4>
          <ul className="space-y-2 text-sm text-white/75">
            <li><Link to="/" className="hover:text-[#f6c34a]">Início</Link></li>
            <li><Link to="/catalogo" className="hover:text-[#f6c34a]">Catálogo completo</Link></li>
            <li><Link to="/blog" className="hover:text-[#f6c34a]">Blog</Link></li>
            <li><Link to="/sobre" className="hover:text-[#f6c34a]">Sobre nós</Link></li>
            <li><Link to="/contato" className="hover:text-[#f6c34a]">Contato</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-[#f6c34a]">Categorias</h4>
          <ul className="space-y-2 text-sm text-white/75">
            <li><Link to="/catalogo?cat=escritorio" className="hover:text-[#f6c34a]">Escritório</Link></li>
            <li><Link to="/catalogo?cat=cadeiras-corporativas" className="hover:text-[#f6c34a]">Cadeiras Corporativas</Link></li>
            <li><Link to="/catalogo?cat=cozinhas" className="hover:text-[#f6c34a]">Cozinhas</Link></li>
            <li><Link to="/catalogo?cat=residencial" className="hover:text-[#f6c34a]">Residencial</Link></li>
            <li><Link to="/catalogo?cat=cadeiras-tela" className="hover:text-[#f6c34a]">Cadeiras em Tela</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-[#f6c34a]">Contato</h4>
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex items-start gap-2"><Phone size={16} className="mt-0.5 shrink-0 text-[#f6c34a]" /> <span>{STORE.whatsappDisplay}</span></li>
            <li className="flex items-start gap-2"><Mail size={16} className="mt-0.5 shrink-0 text-[#f6c34a]" /> <a href={`mailto:${STORE.email}`} className="hover:text-[#f6c34a] break-all">{STORE.email}</a></li>
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-[#f6c34a]" /> <span>{STORE.address}</span></li>
          </ul>
          <a href={waLink()} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 bg-[#25d366] hover:bg-[#1fb957] text-white rounded-full px-5 py-2.5 text-sm font-semibold"><MessageCircle size={16} /> WhatsApp</a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 text-xs text-white/50 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} {STORE.name}. Todos os direitos reservados.</span>
          <Link to="/admin/login" className="hover:text-white/80">Área restrita</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
