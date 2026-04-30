import { useEffect } from 'react';

/**
 * Hook de SEO leve: atualiza title, meta description, OG tags e JSON-LD.
 * Não usa bibliotecas externas para manter o bundle enxuto.
 */
export default function useSEO({
  title,
  description,
  image,
  url,
  type = 'website',
  keywords,
  publishedAt,
  author = 'LDM Móveis',
  jsonLd,
}) {
  useEffect(() => {
    const siteName = 'LDM Móveis';
    const fullTitle = title ? `${title} | ${siteName}` : `${siteName} — Móveis para escritório e residenciais`;
    document.title = fullTitle;

    const setMeta = (attr, name, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const canonical = url || window.location.href;

    setMeta('name', 'description', description || 'Móveis para escritório e residenciais em Brasília e Goiânia. Qualidade, design e atendimento personalizado.');
    setMeta('name', 'keywords', keywords || 'móveis, escritório, residencial, cadeiras, cozinhas, Brasília, Goiânia');
    setMeta('name', 'author', author);

    // Open Graph
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description || '');
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:site_name', siteName);
    if (image) setMeta('property', 'og:image', image);

    // Twitter
    setMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description || '');
    if (image) setMeta('name', 'twitter:image', image);

    // Canonical
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonical);

    // Article metadata
    if (type === 'article') {
      if (publishedAt) setMeta('property', 'article:published_time', publishedAt);
      if (author) setMeta('property', 'article:author', author);
    }

    // JSON-LD
    let script = document.getElementById('ldm-jsonld');
    if (jsonLd) {
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = 'ldm-jsonld';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(jsonLd);
    } else if (script) {
      script.remove();
    }
  }, [title, description, image, url, type, keywords, publishedAt, author, jsonLd]);
}
