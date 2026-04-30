import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import { Button } from '../components/ui/button';
import { Toaster } from '../components/ui/toaster';
import { getProduct, listProducts, createLead } from '../lib/api';
import useSEO from '../hooks/useSEO';
import { useToast } from '../hooks/use-toast';
import { MessageCircle, CheckCircle2, Package, Ruler, ShieldCheck, Truck, ArrowLeft, Loader2 } from 'lucide-react';
import { waLink, STORE } from '../lib/utils-ldm';
import ProductCard from '../components/ProductCard';

const Product = () => {
  const { slug } = useParams();
  const { toast } = useToast();
  const [p, setP] = useState(null);
  const [related, setRelated] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setP(null);
    window.scrollTo(0, 0);
    getProduct(slug).then((prod) => {
      setP(prod);
      setForm((f) => ({ ...f, message: `Olá, tenho interesse no produto: ${prod.name}. Poderiam enviar orçamento?` }));
      listProducts({ category: prod.category, limit: 8 }).then((r) => setRelated(r.items.filter((x) => x.id !== prod.id).slice(0, 4)));
    });
  }, [slug]);

  useSEO({
    title: p?.name,
    description: p ? `${p.name}. ${p.description || 'Solicite orçamento pelo WhatsApp.'}` : null,
    image: p?.image,
    type: 'product',
    keywords: p ? `${p.name}, ${p.category}, móveis LDM` : null,
    jsonLd: p ? {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      image: p.image,
      description: p.description,
      sku: p.sku || p.id,
      category: p.category,
      brand: { '@type': 'Brand', name: 'LDM Móveis' },
    } : null,
  });

  if (!p) return (
    <div className="min-h-screen grid place-items-center">
      <div className="flex items-center gap-2 text-gray-500"><Loader2 className="animate-spin" /> Carregando produto...</div>
    </div>
  );

  const wa = waLink(`Olá! Tenho interesse no produto: ${p.name}. Poderia me enviar orçamento?`);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { toast({ title: 'Preencha todos os campos', variant: 'destructive' }); return; }
    setSending(true);
    try {
      await createLead({ ...form, product_id: p.id, product_name: p.name, source: 'product-page' });
      toast({ title: 'Orçamento enviado!', description: 'Retornaremos em breve pelo seu contato.' });
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch { toast({ title: 'Erro ao enviar', variant: 'destructive' }); } finally { setSending(false); }
  };

  return (
    <div className="min-h-screen bg-[#faf8f4]" style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}>
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-xs text-gray-500 mb-4">
          <Link to="/" className="hover:text-[#0e2a47]">Início</Link> / <Link to="/catalogo" className="hover:text-[#0e2a47]">Catálogo</Link> / <span className="text-[#0e2a47] font-semibold">{p.name}</span>
        </div>
        <Link to="/catalogo" className="inline-flex items-center gap-1 text-sm text-[#0e2a47] hover:text-[#c69a2d] mb-4"><ArrowLeft size={14} /> Voltar ao catálogo</Link>

        <div className="grid md:grid-cols-2 gap-8 bg-white rounded-2xl border border-gray-200 p-4 md:p-8">
          <div className="bg-gray-50 rounded-xl overflow-hidden aspect-square">
            <img src={p.image} alt={p.name} className="w-full h-full object-contain p-6" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl md:text-3xl font-black text-[#0e2a47]">{p.name}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-3 text-sm">
              {p.stock > 0 && (<span className="inline-flex items-center gap-1 text-green-700 font-semibold"><CheckCircle2 size={15} /> {p.stock} em estoque</span>)}
              {p.sku && <span className="text-gray-500">SKU: {p.sku}</span>}
              <span className="text-gray-500 capitalize">Categoria: {p.category.replace(/-/g,' ')}</span>
            </div>
            <p className="text-gray-600 mt-4 leading-relaxed">{p.description}</p>

            <div className="grid grid-cols-3 gap-3 my-5">
              <div className="bg-[#f8f5ef] rounded-lg p-3 text-center"><Truck className="mx-auto text-[#0e2a47]" size={18} /><div className="text-[11px] mt-1 text-gray-600">Entrega rápida</div></div>
              <div className="bg-[#f8f5ef] rounded-lg p-3 text-center"><ShieldCheck className="mx-auto text-[#0e2a47]" size={18} /><div className="text-[11px] mt-1 text-gray-600">Garantia</div></div>
              <div className="bg-[#f8f5ef] rounded-lg p-3 text-center"><Package className="mx-auto text-[#0e2a47]" size={18} /><div className="text-[11px] mt-1 text-gray-600">Embalagem segura</div></div>
            </div>

            <div className="mt-auto space-y-2">
              <div className="text-sm text-gray-500">Preço sob consulta</div>
              <a href={wa} target="_blank" rel="noreferrer"><Button className="w-full bg-[#25d366] hover:bg-[#1fb957] text-white rounded-full h-12 font-bold"><MessageCircle size={16} className="mr-2" /> Orçar pelo WhatsApp</Button></a>
            </div>
          </div>
        </div>

        {/* Lead form */}
        <div className="mt-8 bg-[#0e2a47] text-white rounded-2xl p-6 md:p-8 grid md:grid-cols-[1fr_2fr] gap-6">
          <div>
            <h3 className="text-xl font-black text-[#f6c34a]">Solicitar orçamento online</h3>
            <p className="text-white/70 text-sm mt-2">Preencha o formulário e retornaremos em até 1 dia útil com preço e condições especiais.</p>
            <p className="text-xs text-white/50 mt-4">Ou fale direto: {STORE.whatsappDisplay}</p>
          </div>
          <form onSubmit={submit} className="grid sm:grid-cols-2 gap-3">
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nome completo" className="bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#f6c34a] placeholder:text-white/40" />
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Seu e-mail" className="bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#f6c34a] placeholder:text-white/40" />
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Telefone / WhatsApp" className="bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#f6c34a] placeholder:text-white/40 sm:col-span-2" />
            <textarea required rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Mensagem" className="bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#f6c34a] placeholder:text-white/40 sm:col-span-2" />
            <Button disabled={sending} type="submit" className="bg-[#f6c34a] hover:bg-[#e6b13a] text-[#0e2a47] font-bold rounded-full h-11 sm:col-span-2">{sending ? 'Enviando...' : 'Enviar orçamento'}</Button>
          </form>
        </div>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-black text-[#0e2a47] mb-4">Você também pode gostar</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {related.map((r) => <ProductCard key={r.id} p={r} />)}
            </div>
          </section>
        )}
      </div>

      <Footer />
      <WhatsAppButton />
      <Toaster />
    </div>
  );
};

export default Product;
