import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Search, Calendar, Tag, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { listPosts, listBlogCategories } from '../lib/api';
import useSEO from '../hooks/useSEO';

const Blog = () => {
  const [sp, setSp] = useSearchParams();
  const category = sp.get('cat') || 'all';
  const q = sp.get('q') || '';
  const page = parseInt(sp.get('page') || '1', 10);
  const [cats, setCats] = useState([]);
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(q);

  useEffect(() => { listBlogCategories().then(setCats).catch(() => {}); }, []);
  useEffect(() => {
    setLoading(true);
    listPosts({ category, q, page, limit: 9 }).then(setData).finally(() => setLoading(false));
  }, [category, q, page]);

  useSEO({
    title: 'Blog — Dicas de decoração, ergonomia e ambientes de trabalho',
    description: 'Conteúdo da equipe LDM Móveis sobre decoração, ergonomia, home office, cozinhas, cadeiras e relacionamentos profissionais.',
    keywords: 'blog LDM, dicas decoração, ergonomia trabalho, home office, cadeira ergonômica, cozinha planejada',
  });

  const setParam = (k, v) => {
    const n = new URLSearchParams(sp);
    if (!v || v === 'all') n.delete(k); else n.set(k, String(v));
    if (k !== 'page') n.delete('page');
    setSp(n);
  };

  return (
    <div className="min-h-screen bg-[#faf8f4]" style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}>
      <Header />

      <section className="bg-gradient-to-r from-[#0e2a47] to-[#143b63] text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <span className="inline-block bg-[#f6c34a] text-[#0e2a47] font-semibold text-xs px-3 py-1 rounded-full mb-3">Blog LDM</span>
          <h1 className="text-3xl md:text-4xl font-black">Dicas, tendências e ergonomia</h1>
          <p className="text-white/80 mt-2 max-w-2xl">Conteúdo produzido pela equipe LDM sobre decoração, ergonomia, escritório e relacionamentos profissionais.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 grid md:grid-cols-[240px_1fr] gap-4 sm:gap-6">
        <aside className="bg-white rounded-xl border border-gray-200 p-3 sm:p-4 h-fit md:sticky md:top-24">
          <h3 className="font-bold text-[#0e2a47] mb-2 sm:mb-3">Categorias</h3>
          <ul className="flex md:block gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 md:space-y-1">
            <li className="shrink-0"><button onClick={() => setParam('cat','all')} className={`whitespace-nowrap md:whitespace-normal w-full text-left px-3 py-2 rounded-lg text-sm ${category==='all'?'bg-[#0e2a47] text-white':'bg-gray-50 md:bg-transparent hover:bg-gray-100 text-gray-700'}`}>Todas</button></li>
            {cats.map((c) => (
              <li key={c.slug} className="shrink-0"><button onClick={() => setParam('cat', c.slug)} className={`whitespace-nowrap md:whitespace-normal w-full text-left px-3 py-2 rounded-lg text-sm ${category===c.slug?'bg-[#0e2a47] text-white':'bg-gray-50 md:bg-transparent hover:bg-gray-100 text-gray-700'}`}>{c.label}</button></li>
            ))}
          </ul>
        </aside>

        <main>
          <form onSubmit={(e) => { e.preventDefault(); setParam('q', search.trim()); }} className="flex gap-2 mb-5">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar artigos..." className="pl-10 h-11 bg-white rounded-full" />
            </div>
            <Button type="submit" className="bg-[#0e2a47] hover:bg-[#143b63] text-white rounded-full px-6 h-11">Buscar</Button>
          </form>

          {loading ? (
            <div className="flex items-center justify-center py-24 text-gray-500"><Loader2 className="animate-spin mr-2" /> Carregando...</div>
          ) : data.items.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center text-gray-500">Nenhum artigo encontrado.</div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.items.map((p) => <PostCard key={p.id} p={p} />)}
            </div>
          )}

          {data.pages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <Button variant="outline" disabled={page<=1} onClick={() => setParam('page', page-1)} className="rounded-full"><ChevronLeft size={16} /> Anterior</Button>
              <span className="text-sm text-gray-600 px-3">Página {page} de {data.pages}</span>
              <Button variant="outline" disabled={page>=data.pages} onClick={() => setParam('page', page+1)} className="rounded-full">Próxima <ChevronRight size={16} /></Button>
            </div>
          )}
        </main>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export const PostCard = ({ p }) => (
  <Link to={`/blog/${p.slug}`} className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-[#f6c34a] hover:shadow-lg transition-all flex flex-col">
    <div className="aspect-[16/10] overflow-hidden bg-gray-100">
      {p.cover ? <img src={p.cover} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /> : null}
    </div>
    <div className="p-5 flex flex-col flex-1">
      <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
        <span className="inline-flex items-center gap-1"><Tag size={12} /> {p.category}</span>
        <span className="inline-flex items-center gap-1"><Calendar size={12} /> {new Date(p.created_at).toLocaleDateString('pt-BR')}</span>
      </div>
      <h3 className="font-bold text-[#0e2a47] text-base leading-snug group-hover:text-[#c69a2d] line-clamp-2">{p.title}</h3>
      <p className="text-sm text-gray-600 mt-2 line-clamp-3 flex-1">{p.excerpt}</p>
      <span className="text-[#c69a2d] font-semibold text-sm mt-3">Ler artigo →</span>
    </div>
  </Link>
);

export default Blog;
