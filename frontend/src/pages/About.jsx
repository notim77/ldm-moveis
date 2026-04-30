import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import { Award, Users, Heart, Wrench, Target, Leaf } from 'lucide-react';
import { STORE, waLink } from '../lib/utils-ldm';
import useSEO from '../hooks/useSEO';
import { Button } from '../components/ui/button';

const About = () => {
  useSEO({
    title: 'Sobre a LDM Móveis',
    description: 'Conheça a LDM Móveis: há mais de uma década oferecendo móveis de qualidade para escritórios, clínicas e residências em Brasília e Goiânia.',
    keywords: 'LDM Móveis, sobre, empresa móveis Brasília, móveis Goiânia, história LDM',
  });
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}>
      <Header />

      <section className="bg-gradient-to-br from-[#0e2a47] to-[#143b63] text-white py-14">
        <div className="max-w-7xl mx-auto px-4">
          <span className="inline-block bg-[#f6c34a] text-[#0e2a47] font-semibold text-xs px-3 py-1 rounded-full mb-4">Sobre a LDM</span>
          <h1 className="text-3xl md:text-5xl font-black max-w-3xl">Mobiliando sonhos e transformando ambientes</h1>
          <p className="text-white/80 text-base md:text-lg mt-4 max-w-2xl">
            Há mais de uma década oferecemos móveis de qualidade para escritórios, clínicas e residências em Brasília e Goiânia.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=900" alt="Escritório moderno" className="rounded-2xl shadow-lg" />
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-[#0e2a47]">Quem somos</h2>
          <p className="text-gray-600 mt-4 leading-relaxed">
            A <strong>{STORE.name}</strong> nasceu com o propósito de levar qualidade, ergonomia e design
            acessível para empresas e famílias brasileiras. Trabalhamos com as melhores marcas do mercado,
            oferecendo soluções completas para mobiliar seu espaço.
          </p>
          <p className="text-gray-600 mt-3 leading-relaxed">
            Com equipe especializada e atendimento próximo via WhatsApp, entregamos em todo o DF e Goiás,
            sempre com o compromisso de superar expectativas.
          </p>
          <a href={waLink('Olá, quero conhecer a LDM Móveis')} target="_blank" rel="noreferrer" className="inline-block mt-5">
            <Button className="bg-[#0e2a47] hover:bg-[#143b63] text-white rounded-full px-6 h-11">Fale conosco</Button>
          </a>
        </div>
      </section>

      <section className="bg-[#f8f5ef] py-14">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-black text-[#0e2a47] text-center">Nossos Valores</h2>
          <div className="grid md:grid-cols-3 gap-5 mt-8">
            {[
              { I: Award, t: 'Qualidade', d: 'Trabalhamos apenas com marcas renomadas e produtos certificados.' },
              { I: Users, t: 'Atendimento Humano', d: 'Cada cliente é único. Entendemos suas necessidades antes de sugerir.' },
              { I: Heart, t: 'Paixão', d: 'Amamos o que fazemos e isso se reflete em cada entrega.' },
              { I: Wrench, t: 'Pró-atividade', d: 'Suporte pós-venda, montagem e acompanhamento completo.' },
              { I: Target, t: 'Compromisso', d: 'Prazos respeitados e transparência em todas as etapas.' },
              { I: Leaf, t: 'Sustentabilidade', d: 'Fornecedores com políticas ambientais responsáveis.' },
            ].map((v) => (
              <div key={v.t} className="bg-white rounded-xl p-6 border border-gray-100 hover:border-[#f6c34a] hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-full bg-[#0e2a47] text-[#f6c34a] grid place-items-center mb-3"><v.I size={20} /></div>
                <h3 className="font-bold text-[#0e2a47]">{v.t}</h3>
                <p className="text-sm text-gray-600 mt-2">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-14 grid sm:grid-cols-4 gap-6 text-center">
        {[
          { n: '10+', l: 'Anos no mercado' },
          { n: '1.400+', l: 'Produtos em catálogo' },
          { n: '2.000+', l: 'Clientes atendidos' },
          { n: '98%', l: 'Satisfação' },
        ].map((s) => (
          <div key={s.l} className="p-6 rounded-xl bg-gradient-to-br from-[#0e2a47] to-[#143b63] text-white">
            <div className="text-3xl md:text-4xl font-black text-[#f6c34a]">{s.n}</div>
            <div className="text-sm mt-1 text-white/80">{s.l}</div>
          </div>
        ))}
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default About;
