import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, STORE } from '../mock';
import { Button } from './ui/button';

const Hero = () => {
  const [i, setI] = useState(0);
  const len = HERO_SLIDES.length;

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % len), 6000);
    return () => clearInterval(t);
  }, [len]);

  const slide = HERO_SLIDES[i];
  const wa = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent('Olá, vi o site LDM Móveis e gostaria de fazer um orçamento.')}`;

  return (
    <section id="home" className="relative bg-gradient-to-br from-[#0e2a47] to-[#143b63] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-10 md:py-16 grid md:grid-cols-2 gap-6 md:gap-8 items-center">
        <div className="text-white space-y-4 md:space-y-5 order-2 md:order-1">
          <span className="inline-block bg-[#f6c34a] text-[#0e2a47] font-semibold text-xs px-3 py-1 rounded-full">
            LDM Móveis · Destaques da Semana
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black leading-tight">{slide.title}</h1>
          <p className="text-white/80 text-sm sm:text-base md:text-lg max-w-md">{slide.subtitle}</p>
          <div className="flex flex-wrap gap-2 sm:gap-3 pt-2">
            <a href="#destaques">
              <Button className="bg-[#f6c34a] hover:bg-[#e6b13a] text-[#0e2a47] font-bold rounded-full h-11 sm:h-12 px-5 sm:px-6">
                {slide.cta}
              </Button>
            </a>
            <a href={wa} target="_blank" rel="noreferrer">
              <Button variant="outline" className="border-white/60 text-white bg-transparent hover:bg-white/10 rounded-full h-11 sm:h-12 px-5 sm:px-6">
                Fale no WhatsApp
              </Button>
            </a>
          </div>
          <div className="flex gap-2 pt-3 sm:pt-4">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all ${idx === i ? 'bg-[#f6c34a] w-10' : 'bg-white/40 w-6'}`}
                aria-label={`Slide ${idx+1}`}
              />
            ))}
          </div>
        </div>

        <div className="relative order-1 md:order-2">
          <div className="aspect-[4/3] rounded-xl md:rounded-2xl overflow-hidden shadow-2xl bg-white/10">
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover transition-opacity duration-500" />
          </div>
          <button
            onClick={() => setI((i - 1 + len) % len)}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full grid place-items-center shadow"
            aria-label="Anterior"
          >
            <ChevronLeft className="text-[#0e2a47]" />
          </button>
          <button
            onClick={() => setI((i + 1) % len)}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full grid place-items-center shadow"
            aria-label="Próximo"
          >
            <ChevronRight className="text-[#0e2a47]" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
