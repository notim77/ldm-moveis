import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import { Toaster } from '../components/ui/toaster';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';
import { MessageCircle, Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { STORE, waLink } from '../lib/utils-ldm';
import { createLead } from '../lib/api';
import useSEO from '../hooks/useSEO';

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);

  useSEO({
    title: 'Contato — Fale com a LDM Móveis',
    description: 'Entre em contato com a LDM Móveis pelo WhatsApp (61) 99864-4870 ou envie uma mensagem. Atendimento em Brasília, Goiânia e região.',
    keywords: 'contato LDM Móveis, whatsapp LDM, fale conosco, orçamento móveis',
  });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { toast({ title: 'Preencha nome, e-mail e mensagem', variant: 'destructive' }); return; }
    setSending(true);
    try {
      await createLead({ ...form, source: 'contact-page' });
      toast({ title: 'Mensagem enviada!', description: 'Nossa equipe retornará em breve.' });
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch { toast({ title: 'Erro ao enviar', variant: 'destructive' }); } finally { setSending(false); }
  };

  return (
    <div className="min-h-screen bg-[#faf8f4]" style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}>
      <Header />
      <section className="bg-gradient-to-r from-[#0e2a47] to-[#143b63] text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-black">Fale conosco</h1>
          <p className="text-white/80 mt-2">Estamos prontos para atender você. Envie sua mensagem que retornamos rapidinho.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-[1fr_1.5fr] gap-6">
        <aside className="bg-white rounded-2xl border border-gray-200 p-6 h-fit space-y-4">
          <h3 className="font-bold text-[#0e2a47] text-lg">Contato direto</h3>
          <ContactRow I={Phone} label="WhatsApp / Telefone" value={STORE.whatsappDisplay} />
          <ContactRow I={Mail} label="E-mail" value={STORE.email} href={`mailto:${STORE.email}`} />
          <ContactRow I={MapPin} label="Atuação" value={STORE.address} />
          <ContactRow I={Clock} label="Horário" value={STORE.hours} />
          <a href={waLink()} target="_blank" rel="noreferrer">
            <Button className="w-full bg-[#25d366] hover:bg-[#1fb957] text-white rounded-full h-11 mt-3"><MessageCircle size={16} className="mr-2" /> Falar no WhatsApp</Button>
          </a>
        </aside>

        <main className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
          <h2 className="text-xl font-black text-[#0e2a47]">Envie uma mensagem</h2>
          <p className="text-sm text-gray-500 mt-1">Preencha seus dados que entraremos em contato.</p>
          <form onSubmit={submit} className="mt-5 grid sm:grid-cols-2 gap-3">
            <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nome *" />
            <Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="E-mail *" />
            <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Telefone (WhatsApp)" className="sm:col-span-2" />
            <Textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Como podemos ajudar? *" className="sm:col-span-2" />
            <Button disabled={sending} type="submit" className="bg-[#0e2a47] hover:bg-[#143b63] text-white rounded-full h-11 sm:col-span-2">
              <Send size={16} className="mr-2" /> {sending ? 'Enviando...' : 'Enviar mensagem'}
            </Button>
          </form>
        </main>
      </div>

      <Footer />
      <WhatsAppButton />
      <Toaster />
    </div>
  );
};

const ContactRow = ({ I, label, value, href }) => {
  const inner = (
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-full bg-[#f8f5ef] text-[#0e2a47] grid place-items-center shrink-0"><I size={18} /></div>
      <div>
        <div className="text-[11px] uppercase tracking-wide text-gray-400 font-semibold">{label}</div>
        <div className="text-sm text-[#0e2a47] font-semibold">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href} className="block hover:text-[#c69a2d]">{inner}</a> : inner;
};

export default Contact;
