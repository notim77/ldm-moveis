import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import Categories from '../components/Categories';
import ProductSection from '../components/ProductSection';
import WhatsAppButton from '../components/WhatsAppButton';
import Footer from '../components/Footer';
import { Toaster } from '../components/ui/toaster';
import { listProducts } from '../lib/api';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { waLink } from '../lib/utils-ldm';

const Home = () => {
  const [sections, setSections] = useState({});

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
    };
    load();
  }, []);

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

      <Footer />
      <WhatsAppButton />
      <Toaster />
    </div>
  );
};

export default Home;
