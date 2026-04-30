import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import Markdown from '../components/Markdown';
import { PostCard } from './Blog';
import { ArrowLeft, Calendar, Tag, User, Loader2, Share2 } from 'lucide-react';
import { getPost, listPosts } from '../lib/api';
import useSEO from '../hooks/useSEO';

const BlogPost = () => {
  const { slug } = useParams();
  const [p, setP] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    setP(null);
    window.scrollTo(0, 0);
    getPost(slug).then((post) => {
      setP(post);
      listPosts({ category: post.category, limit: 4 }).then((r) => setRelated(r.items.filter((x) => x.id !== post.id).slice(0, 3)));
    }).catch(() => {});
  }, [slug]);

  const jsonLd = p ? {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.meta_description || p.excerpt,
    image: p.cover,
    datePublished: p.created_at,
    dateModified: p.created_at,
    author: { '@type': 'Organization', name: p.author || 'LDM Móveis' },
    publisher: {
      '@type': 'Organization',
      name: 'LDM Móveis',
      logo: { '@type': 'ImageObject', url: `${window.location.origin}/favicon.ico` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': window.location.href },
  } : null;

  useSEO({
    title: p?.title,
    description: p?.meta_description || p?.excerpt,
    image: p?.cover,
    type: 'article',
    keywords: p?.keywords,
    publishedAt: p?.created_at,
    author: p?.author,
    jsonLd,
  });

  if (!p) return (
    <div className="min-h-screen grid place-items-center">
      <div className="flex items-center gap-2 text-gray-500"><Loader2 className="animate-spin" /> Carregando artigo...</div>
    </div>
  );

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: p.title, url }); return; } catch {}
    }
    navigator.clipboard?.writeText(url);
    alert('Link copiado!');
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}>
      <Header />

      <article className="max-w-3xl mx-auto px-4 py-6 sm:py-8">
        <div className="text-xs text-gray-500 mb-4 break-words">
          <Link to="/" className="hover:text-[#0e2a47]">Início</Link> / <Link to="/blog" className="hover:text-[#0e2a47]">Blog</Link> / <span className="text-[#0e2a47] font-semibold">{p.title}</span>
        </div>
        <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-[#0e2a47] hover:text-[#c69a2d] mb-4"><ArrowLeft size={14} /> Voltar ao blog</Link>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0e2a47] leading-tight">{p.title}</h1>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-4 text-xs sm:text-sm text-gray-500">
          <span className="inline-flex items-center gap-1"><User size={14} /> {p.author}</span>
          <span className="inline-flex items-center gap-1"><Calendar size={14} /> {new Date(p.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}</span>
          <span className="inline-flex items-center gap-1 capitalize"><Tag size={14} /> {p.category}</span>
          <button onClick={share} className="inline-flex items-center gap-1 sm:ml-auto text-[#0e2a47] hover:text-[#c69a2d] font-semibold"><Share2 size={14} /> Compartilhar</button>
        </div>

        {p.cover && <img src={p.cover} alt={p.title} className="w-full aspect-[16/9] object-cover rounded-xl sm:rounded-2xl mt-5 sm:mt-6" />}

        <p className="text-base sm:text-lg text-gray-600 mt-5 sm:mt-6 leading-relaxed font-medium">{p.excerpt}</p>

        <div className="mt-3 sm:mt-4">
          <Markdown text={p.content} />
        </div>

        {p.tags?.length > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap gap-2">
            {p.tags.map((t) => <span key={t} className="text-xs bg-[#f8f5ef] text-[#0e2a47] px-3 py-1 rounded-full">#{t}</span>)}
          </div>
        )}
      </article>

      {related.length > 0 && (
        <section className="bg-[#faf8f4] py-12 mt-8">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-black text-[#0e2a47] mb-5">Leia também</h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {related.map((r) => <PostCard key={r.id} p={r} />)}
            </div>
          </div>
        </section>
      )}

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default BlogPost;
