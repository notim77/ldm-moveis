import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import Categories from '../components/Categories';
import ProductSection from '../components/ProductSection';
import WhatsAppButton from '../components/WhatsAppButton';
import Footer from '../components/Footer';
import { Toaster } from '../components/ui/toaster';
import { listProducts, listPosts } from '../lib/api';
import useSEO from '../hooks/useSEO';
import { Link } from 'react-router-dom';
import { MessageCircle, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { waLink } from '../lib/utils-ldm';

const Home = () => {
  const [sections, setSections] = useState({});
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const load = async () => {
      const keys = [
        ['destaques', { featured: true, limit: 16 }],
        ['corporativas', { category: 'cadeiras-corporativas', limit: 12 }],
        ['residencial', { category: 'residencial', limit: 12 }],
        ['cozinhas', { category: 'cozinhas', limit: 12 }],
        ['escritorio', { category: 'escritorio', limit: 12 }],
        ['cadeiras-residenciais', { category: 'cadeiras-residenciais', limit: 12 }],
        ['tela', { category: 'cadeiras-tela', limit: 12 }],
      ];
      const results = {};
      for (const [k, params] of keys) {
        try { const r = await listProducts(params); results[k] = r.items; } catch { results[k] = []; }
      }
      setSections(results);
      try { const rb = await listPosts({ limit: 3 }); setPosts(rb.items); } catch { setPosts([]); }
    };
    load();
  }, []);

  useSEO({
    title: 'Móveis para escritório e residenciais em Brasília e Goiânia',
    description: 'LDM Móveis: catálogo completo de cadeiras corporativas, mesas, cozinhas moduladas e móveis residenciais. Entrega em todo DF e Goiás, atendimento via WhatsApp.',
    keywords: 'móveis Brasília, móveis Goiânia, cadeira de escritório, cozinha modulada, home office, móveis residenciais, LDM Móveis',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FurnitureStore',
      name: 'LDM Móveis',
      description: 'Móveis para escritório e residenciais em Brasília e Goiânia',
      areaServed: ['Brasília', 'Goiânia', 'Distrito Federal', 'Goiás'],
      telephone: '+5561998644870',
      email: 'dosanjosmoveis9@gmail.com',
    },
  });

  return (
    <div className="min-h-screen bg-white text-[#0e2a47]" style={{ fontFamily: "'Montserrat', 'Poppins', system-ui, sans-serif" }}>
      <Header />
      <Hero />
      <Benefits />
      <Categories />

      {sections.destaques?.length > 0 && (
        <ProductSection id="destaques" title="Destaques LDM" subtitle="Ofertas exclusivas para seu negócio. Venda ainda mais!" products={sections.destaques} accent="#f6c34a" />
      )}

      {sections.corporativas?.length > 0 && (
        <ProductSection id="corporativas" title="Cadeiras Corporativas" subtitle="Encontre a cadeira ideal para o seu espaço!" products={sections.corporativas} />
      )}

      <section className="bg-gradient-to-r from-[#0e2a47] to-[#143b63] text-white">
        <div className="max-w-7xl mx-auto px-4 py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-black">Precisa de um projeto completo?</h3>
            <p className="text-white/80 mt-2 max-w-xl">Mobiliamos escritórios, clínicas e residências com soluções sob medida. Fale conosco e receba um orçamento personalizado.</p>
          </div>
          <a href={waLink('Olá, gostaria de um orçamento personalizado.')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#f6c34a] text-[#0e2a47] hover:bg-[#e6b13a] rounded-full px-6 py-3 font-bold"><MessageCircle size={18} /> Solicitar Orçamento</a>
        </div>
      </section>

      {sections.cozinhas?.length > 0 && (
        <ProductSection id="cozinhas" title="Cozinhas Moduladas" subtitle="Designs modernos para sua casa" products={sections.cozinhas} />
      )}

      {sections.escritorio?.length > 0 && (
        <div className="bg-[#f8f5ef]"><ProductSection id="escritorio" title="Móveis para Escritório" subtitle="Robustez e qualidade para seu ambiente corporativo" products={sections.escritorio} /></div>
      )}

      {sections.residencial?.length > 0 && (
        <ProductSection id="residencial" title="Residencial" subtitle="Produtos cuidadosamente escolhidos para você" products={sections.residencial} />
      )}

      {sections['cadeiras-residenciais']?.length > 0 && (
        <div className="bg-[#f8f5ef]"><ProductSection id="cadeiras-residenciais" title="Cadeiras Residenciais" subtitle="Cadeiras de jantar, design moderno e decorativas" products={sections['cadeiras-residenciais']} /></div>
      )}

      {sections.tela?.length > 0 && (
        <ProductSection id="tela" title="Cadeiras para Escritório Tela" subtitle="Conforto e ergonomia para longas jornadas" products={sections.tela} />
      )}

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl md:text-3xl font-black text-[#0e2a47]">Explore nosso catálogo completo</h3>
          <p className="text-gray-500 mt-2">Mais de 1.400 produtos em todas as categorias</p>
          <Link to="/catalogo"><Button className="mt-5 bg-[#0e2a47] hover:bg-[#143b63] text-white rounded-full h-12 px-8 font-bold">Ver catálogo</Button></Link>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="py-14 bg-[#f8f5ef]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-end justify-between gap-4 mb-6 flex-wrap">
              <div>
                <div className="inline-block h-1 w-10 rounded-full mb-3 bg-[#f6c34a]" />
                <h2 className="text-2xl md:text-3xl font-black text-[#0e2a47]">Últimas do Blog</h2>
                <p className="text-gray-500 mt-1 text-sm">Dicas de decoração, ergonomia e muito mais</p>
              </div>
              <Link to="/blog" className="text-[#0e2a47] font-semibold hover:text-[#c69a2d] text-sm inline-flex items-center gap-1">Ver todos <ArrowRight size={14} /></Link>
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              {posts.map((p) => (
                <Link key={p.id} to={`/blog/${p.slug}`} className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-[#f6c34a] hover:shadow-lg transition-all flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                    {p.cover && <img src={p.cover} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />}
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                      <Calendar size={12} /> {new Date(p.created_at).toLocaleDateString('pt-BR')}
                      <span className="capitalize">· {p.category}</span>
                    </div>
                    <h3 className="font-bold text-[#0e2a47] leading-snug group-hover:text-[#c69a2d] line-clamp-2">{p.title}</h3>
                    <p className="text-sm text-gray-600 mt-2 line-clamp-3 flex-1">{p.excerpt}</p>
                    <span className="text-[#c69a2d] font-semibold text-sm mt-3">Ler artigo →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
      <WhatsAppButton />
      <Toaster />
    </div>
  );
};

export default Home;
