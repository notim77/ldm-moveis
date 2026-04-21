import React from 'react';
import { Building2, Home, Armchair, Briefcase, Utensils, Package } from 'lucide-react';

const cats = [
  { icon: Briefcase, label: 'Escritório', href: '#escritorio' },
  { icon: Armchair, label: 'Cadeiras Corp.', href: '#corporativas' },
  { icon: Home, label: 'Residencial', href: '#residencial' },
  { icon: Utensils, label: 'Cozinhas', href: '#residencial' },
  { icon: Building2, label: 'Tela', href: '#tela' },
  { icon: Package, label: 'Dia a Dia', href: '#cadeiras-residenciais' },
];

const Categories = () => {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-lg font-bold text-[#0e2a47] mb-4">Navegue por Categorias</h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {cats.map((c) => (
            <a key={c.label} href={c.href} className="group flex flex-col items-center gap-2 py-5 rounded-xl border border-gray-200 hover:border-[#f6c34a] hover:bg-[#f6c34a]/5 transition-colors">
              <div className="w-12 h-12 rounded-full bg-[#f8f5ef] grid place-items-center group-hover:bg-[#0e2a47] text-[#0e2a47] group-hover:text-[#f6c34a] transition-colors">
                <c.icon size={22} />
              </div>
              <span className="text-xs font-semibold text-[#0e2a47] text-center">{c.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
