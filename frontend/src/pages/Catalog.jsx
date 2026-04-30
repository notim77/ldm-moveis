import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ProductCard from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Toaster } from '../components/ui/toaster';
import { listProducts, listCategories } from '../lib/api';
import useSEO from '../hooks/useSEO';
import { Search, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';

const Catalog = () => {
  const [sp, setSp] = useSearchParams();
  const category = sp.get('cat') || 'all';
  const q = sp.get('q') || '';
  const page = parseInt(sp.get('page') || '1', 10);

  const [cats, setCats] = useState([]);
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(q);

  useSEO({
    title: q ? `Busca: ${q} — Catálogo` : 'Catálogo completo de móveis',
    description: 'Catálogo com mais de 1.400 produtos: cadeiras corporativas, mesas de escritório, cozinhas moduladas, móveis residenciais e muito mais.',
    keywords: 'catálogo móveis, cadeiras escritório, cozinhas moduladas, mesas escritório, móveis residenciais',
  });

  useEffect(() => { listCategories().then(setCats).catch(() => {}); }, []);

  useEffect(() => {
    setLoading(true);
    listProducts({ category, q, page, limit: 24 })
      .then(setData)
      .finally(() => setLoading(false));
  }, [category, q, page]);

  const setParam = (k, v) => {
    const next = new URLSearchParams(sp);
    if (v == null || v === '' || v === 'all') next.delete(k); else next.set(k, String(v));
    if (k !== 'page') next.delete('page');
    setSp(next);
  };

  const onSearch = (e) => {
    e.preventDefault();
    setParam('q', search.trim());
  };

  return (
    <div className="min-h-screen bg-[#faf8f4]" style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}>
      <Header />

      <div className="bg-gradient-to-r from-[#0e2a47] to-[#143b63] text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-xs text-white/60 mb-1"><Link to="/" className="hover:text-[#f6c34a]">Início</Link> / Catálogo</div>
          <h1 className="text-2xl md:text-3xl font-black">Catálogo Completo LDM</h1>
          <p className="text-white/80 text-sm mt-1">{data.total} produtos disponíveis</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 grid md:grid-cols-[240px_1fr] gap-4 sm:gap-6">
        <aside className="bg-white rounded-xl border border-gray-200 p-3 sm:p-4 h-fit md:sticky md:top-24">
          <h3 className="font-bold text-[#0e2a47] mb-2 sm:mb-3">Categorias</h3>
          <ul className="flex md:block gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 md:space-y-1">
            <li className="shrink-0"><button onClick={() => setParam('cat', 'all')} className={`whitespace-nowrap md:whitespace-normal w-full text-left px-3 py-2 rounded-lg text-sm ${category === 'all' ? 'bg-[#0e2a47] text-white' : 'bg-gray-50 md:bg-transparent hover:bg-gray-100 text-gray-700'}`}>
                Todos
              </button>
            </li>
            {cats.map((c) => (
              <li key={c.slug} className="shrink-0">
                <button onClick={() => setParam('cat', c.slug)} className={`whitespace-nowrap md:whitespace-normal w-full text-left px-3 py-2 rounded-lg text-sm md:flex md:items-center md:justify-between ${category === c.slug ? 'bg-[#0e2a47] text-white' : 'bg-gray-50 md:bg-transparent hover:bg-gray-100 text-gray-700'}`}>
                  <span>{c.label}</span>
                  <span className={`hidden md:inline text-xs ${category === c.slug ? 'text-white/70' : 'text-gray-400'}`}>{c.count}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <main>
          <form onSubmit={onSearch} className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar no catálogo..."
                className="pl-10 h-11 bg-white rounded-full"
              />
            </div>
            <Button type="submit" className="bg-[#0e2a47] hover:bg-[#143b63] text-white rounded-full px-6 h-11">Buscar</Button>
          </form>

          {loading ? (
            <div className="flex items-center justify-center py-24 text-gray-500"><Loader2 className="animate-spin mr-2" /> Carregando produtos...</div>
          ) : data.items.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center text-gray-500">Nenhum produto encontrado.</div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {data.items.map((p) => <ProductCard key={p.id} p={p} />)}
              </div>
              {/* pagination */}
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button variant="outline" disabled={page <= 1} onClick={() => setParam('page', page - 1)} className="rounded-full">
                  <ChevronLeft size={16} /> Anterior
                </Button>
                <span className="text-sm text-gray-600 px-3">Página {page} de {data.pages}</span>
                <Button variant="outline" disabled={page >= data.pages} onClick={() => setParam('page', page + 1)} className="rounded-full">
                  Próxima <ChevronRight size={16} />
                </Button>
              </div>
            </>
          )}
        </main>
      </div>

      <Footer />
      <WhatsAppButton />
      <Toaster />
    </div>
  );
};

export default Catalog;
