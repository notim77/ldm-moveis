import React, { useEffect, useState } from 'react';
import { adminStats } from '../lib/api';
import { Package, MessageSquare, CheckCircle2, Inbox } from 'lucide-react';

const AdminDashboard = () => {
  const [s, setS] = useState({ total_products: 0, active_products: 0, total_leads: 0, new_leads: 0 });
  useEffect(() => { adminStats().then(setS).catch(() => {}); }, []);
  const cards = [
    { I: Package, label: 'Produtos Totais', value: s.total_products, color: '#0e2a47' },
    { I: CheckCircle2, label: 'Produtos Ativos', value: s.active_products, color: '#16a34a' },
    { I: MessageSquare, label: 'Leads Totais', value: s.total_leads, color: '#c69a2d' },
    { I: Inbox, label: 'Leads Novos', value: s.new_leads, color: '#dc2626' },
  ];
  return (
    <div>
      <h1 className="text-2xl font-black text-[#0e2a47]">Dashboard</h1>
      <p className="text-gray-500 text-sm">Visão geral do sistema LDM Móveis</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg grid place-items-center text-white" style={{ background: c.color }}><c.I size={18} /></div>
            <div className="text-3xl font-black text-[#0e2a47] mt-3">{c.value}</div>
            <div className="text-xs text-gray-500 mt-1">{c.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-bold text-[#0e2a47]">Ações rápidas</h2>
        <p className="text-sm text-gray-500 mt-1">Gerencie produtos e leads no menu lateral. Você pode criar, editar ou desativar produtos, bem como responder orçamentos recebidos.</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
