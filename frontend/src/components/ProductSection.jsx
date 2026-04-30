import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

const ProductSection = ({ id, title, subtitle, products, onView, accent = '#0e2a47' }) => {
  const scroller = useRef(null);

  const scroll = (dir) => {
    if (!scroller.current) return;
    const w = scroller.current.clientWidth;
    scroller.current.scrollBy({ left: dir * (w * 0.8), behavior: 'smooth' });
  };

  return (
    <section id={id} className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-block h-1 w-10 rounded-full mb-3" style={{ background: accent }} />
            <h2 className="text-2xl md:text-3xl font-black text-[#0e2a47]">{title}</h2>
            {subtitle && <p className="text-gray-500 mt-1 text-sm md:text-base">{subtitle}</p>}
          </div>
          <div className="hidden md:flex gap-2">
            <button onClick={() => scroll(-1)} className="w-10 h-10 rounded-full border border-gray-200 hover:border-[#f6c34a] grid place-items-center text-[#0e2a47]" aria-label="Esquerda">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => scroll(1)} className="w-10 h-10 rounded-full border border-gray-200 hover:border-[#f6c34a] grid place-items-center text-[#0e2a47]" aria-label="Direita">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Grid responsivo: 2 col no mobile, horizontal scroll em telas maiores */}
        <div className="grid grid-cols-2 sm:hidden gap-3">
          {products.slice(0, 8).map((p) => (
            <ProductCard key={`${id}-${p.id}-${p.sku}`} p={p} onView={onView} />
          ))}
        </div>
        <div ref={scroller} className="hidden sm:grid sm:grid-flow-col sm:auto-cols-[minmax(220px,1fr)] md:auto-cols-[minmax(240px,1fr)] lg:auto-cols-[minmax(240px,1fr)] gap-4 overflow-x-auto pb-2 scroll-smooth snap-x">
          {products.map((p) => (
            <div key={`${id}-${p.id}-${p.sku}`} className="snap-start">
              <ProductCard p={p} onView={onView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
