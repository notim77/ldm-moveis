import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, CheckCircle2, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '../hooks/use-toast';
import { waLink } from '../lib/utils-ldm';

const ProductCard = ({ p }) => {
  const [fav, setFav] = useState(false);
  const { toast } = useToast();
  const wa = waLink(`Olá! Tenho interesse no produto: ${p.name}. Poderia me enviar orçamento?`);

  const toggleFav = (e) => {
    e.preventDefault(); e.stopPropagation();
    setFav(!fav);
    toast({ title: !fav ? 'Adicionado aos favoritos' : 'Removido dos favoritos', description: p.name });
  };

  return (
    <div className="group relative bg-white rounded-xl border border-gray-200 hover:border-[#f6c34a] hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
      <button
        onClick={toggleFav}
        className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full grid place-items-center transition-colors ${fav ? 'bg-[#f6c34a] text-[#0e2a47]' : 'bg-white/90 text-gray-400 hover:text-[#0e2a47]'} shadow`}
        aria-label="Favoritar"
      >
        <Heart size={16} fill={fav ? 'currentColor' : 'none'} />
      </button>

      <Link to={`/produto/${p.slug}`} className="block relative aspect-square bg-gray-50 overflow-hidden">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all bg-[#0e2a47] text-white rounded-full py-2 text-xs font-semibold flex items-center justify-center gap-2">
          <Eye size={14} /> Ver detalhes
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link to={`/produto/${p.slug}`} className="text-sm font-semibold text-[#0e2a47] line-clamp-2 min-h-[2.6rem] leading-snug hover:text-[#c69a2d]">
          {p.name}
        </Link>
        {p.stock > 0 && (
          <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
            <CheckCircle2 size={14} className="text-green-600" />
            <span>{p.stock} em estoque</span>
          </div>
        )}
        {p.sku && <div className="text-[11px] text-gray-400 mt-1">SKU: {p.sku}</div>}
        <div className="mt-auto pt-3 border-t border-gray-100 flex items-center gap-2">
          <span className="text-xs text-gray-600">Consultar</span>
          <a href={wa} target="_blank" rel="noreferrer" className="ml-auto" onClick={(e) => e.stopPropagation()}>
            <Button size="sm" className="bg-[#25d366] hover:bg-[#1fb957] text-white rounded-full h-9 px-4 text-xs">
              <MessageCircle size={14} className="mr-1.5" /> Orçar
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
