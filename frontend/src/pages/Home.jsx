import React, { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import Categories from '../components/Categories';
import ProductSection from '../components/ProductSection';
import ProductModal from '../components/ProductModal';
import WhatsAppButton from '../components/WhatsAppButton';
import Footer from '../components/Footer';
import { Toaster } from '../components/ui/toaster';
import {
  DESTAQUES,
  CORPORATIVAS,
  RESIDENCIAL,
  ESCRITORIO_40,
  CADEIRAS_RESIDENCIAIS,
  TELA,
  STORE,
} from '../mock';
import { MessageCircle } from 'lucide-react';

const Home = () => {
  const [current, setCurrent] = useState(null);
  const [open, setOpen] = useState(false);

  const handleView = (p) => {
    setCurrent(p);
    setOpen(true);
  };

  const wa = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent('Olá, gostaria de um orçamento personalizado.')}`;

  return (
    <div className="min-h-screen bg-white text-[#0e2a47]" style={{ fontFamily: "'Montserrat', 'Poppins', system-ui, sans-serif" }}>
      <Header />
      <Hero />
      <Benefits />
      <Categories />

      <ProductSection
        id="destaques"
        title="Destaques LDM"
        subtitle="Ofertas exclusivas para seu negócio. Venda ainda mais!"
        products={DESTAQUES}
        onView={handleView}
        accent="#f6c34a"
      />

      <ProductSection
        id="corporativas"
        title="Cadeiras Corporativas"
        subtitle="Encontre a cadeira ideal para o seu espaço!"
        products={CORPORATIVAS}
        onView={handleView}
      />

      {/* Banner call-out */}
      <section className="bg-gradient-to-r from-[#0e2a47] to-[#143b63] text-white">
        <div className="max-w-7xl mx-auto px-4 py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-black">Precisa de um projeto completo?</h3>
            <p className="text-white/80 mt-2 max-w-xl">
              Mobiliamos escritórios, clínicas e residências com soluções sob medida.
              Fale conosco e receba um orçamento personalizado.
            </p>
          </div>
          <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#f6c34a] text-[#0e2a47] hover:bg-[#e6b13a] rounded-full px-6 py-3 font-bold">
            <MessageCircle size={18} /> Solicitar Orçamento
          </a>
        </div>
      </section>

      <ProductSection
        id="residencial"
        title="Residencial"
        subtitle="Produtos cuidadosamente escolhidos para você!"
        products={RESIDENCIAL}
        onView={handleView}
      />

      <div className="bg-[#f8f5ef]">
        <ProductSection
          id="escritorio"
          title="Móveis para Escritório 40mm"
          subtitle="Robustez e qualidade para seu ambiente corporativo"
          products={ESCRITORIO_40}
          onView={handleView}
        />
      </div>

      <ProductSection
        id="cadeiras-residenciais"
        title="Cadeiras Residenciais"
        subtitle="Escolha entre cadeiras de jantar, de design moderno, acolchoadas e decorativas."
        products={CADEIRAS_RESIDENCIAIS}
        onView={handleView}
      />

      <div className="bg-[#f8f5ef]">
        <ProductSection
          id="tela"
          title="Cadeiras para Escritório Tela"
          subtitle="Conforto e ergonomia para longas jornadas de trabalho"
          products={TELA}
          onView={handleView}
        />
      </div>

      <Footer />
      <WhatsAppButton />
      <ProductModal product={current} open={open} onOpenChange={setOpen} />
      <Toaster />
    </div>
  );
};

export default Home;
