import React, { useState } from 'react';
import { Search, Menu, X, Phone, Mail, MapPin, Clock, ShoppingBag } from 'lucide-react';
import { STORE, NAV } from '../mock';
import { Button } from './ui/button';
import { Input } from './ui/input';

const Header = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const wa = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent('Olá! Vim do site LDM Móveis e gostaria de mais informações.')}`;

  return (
    <header className="w-full bg-white sticky top-0 z-50 shadow-sm">
      {/* Top bar */}
      <div className="bg-[#0e2a47] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5"><Clock size={13} /> {STORE.hours}</span>
            <span className="hidden md:flex items-center gap-1.5"><MapPin size={13} /> {STORE.address}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`mailto:${STORE.email}`} className="hidden sm:flex items-center gap-1.5 hover:text-[#f6c34a]"><Mail size={13} /> {STORE.email}</a>
            <a href={`tel:+${STORE.whatsapp}`} className="flex items-center gap-1.5 hover:text-[#f6c34a]"><Phone size={13} /> {STORE.whatsappDisplay}</a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <div className="w-11 h-11 rounded-md bg-[#0e2a47] text-[#f6c34a] grid place-items-center font-black text-lg">LDM</div>
          <div className="leading-tight">
            <div className="font-bold text-[#0e2a47] text-lg">{STORE.name}</div>
            <div className="text-[11px] text-gray-500 -mt-0.5">{STORE.tagline}</div>
          </div>
        </a>

        {/* Search */}
        <div className="flex-1 hidden md:flex items-center gap-2 max-w-xl mx-auto relative">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar produtos, cadeiras, mesas..."
            className="pl-10 pr-4 h-11 rounded-full border-gray-300 focus-visible:ring-[#f6c34a]"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        </div>

        {/* CTA */}
        <div className="flex items-center gap-2">
          <a href={wa} target="_blank" rel="noreferrer" className="hidden md:inline-flex">
            <Button className="bg-[#25d366] hover:bg-[#1fb957] text-white rounded-full px-5 h-11">
              <Phone size={16} className="mr-2" /> Orçamento
            </Button>
          </a>
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-[#0e2a47]">
            {open ? <X /> : <Menu />}
          </button>
          <button className="relative p-2 text-[#0e2a47] hidden md:block">
            <ShoppingBag />
          </button>
        </div>
      </div>

      {/* Nav */}
      <nav className="border-t border-gray-100 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 overflow-x-auto">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="px-4 py-3 text-sm text-gray-700 hover:text-[#0e2a47] hover:bg-[#f6c34a]/20 transition-colors font-medium whitespace-nowrap"
            >
              {n.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-2">
            <div className="flex items-center gap-2 mb-2">
              <Search size={18} className="text-gray-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar..."
                className="flex-1 py-2 outline-none text-sm"
              />
            </div>
          </div>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block px-4 py-3 border-t border-gray-100 text-sm text-gray-700 hover:bg-gray-50">
              {n.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
