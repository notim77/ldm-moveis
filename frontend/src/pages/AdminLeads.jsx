import React, { useEffect, useState } from 'react';
import { adminListLeads, adminUpdateLead, adminDeleteLead } from '../lib/api';
import { Button } from '../components/ui/button';
import { useToast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';
import { Trash2, Mail, Phone, Package, RefreshCw } from 'lucide-react';

const STATUSES = [
  { v: 'new', label: 'Novo', color: 'bg-red-100 text-red-700' },
  { v: 'contacted', label: 'Em contato', color: 'bg-yellow-100 text-yellow-700' },
  { v: 'closed', label: 'Fechado', color: 'bg-green-100 text-green-700' },
];

const AdminLeads = () => {
  const [leads, setLeads] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const load = () => {
    setLoading(true);
    adminListLeads(filter || undefined).then(setLeads).finally(() => setLoading(false));
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [filter]);

  const changeStatus = async (id, status) => {
    await adminUpdateLead(id, { status });
    toast({ title: 'Status atualizado' });
    load();
  };
  const remove = async (id) => {
    if (!window.confirm('Excluir lead?')) return;
    await adminDeleteLead(id);
    toast({ title: 'Lead excluído' });
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-[#0e2a47]">Leads / Orçamentos</h1>
          <p className="text-gray-500 text-sm">{leads.length} leads encontrados</p>
        </div>
        <Button onClick={load} variant="outline" className="rounded-full"><RefreshCw size={14} className="mr-2" /> Atualizar</Button>
      </div>

      <div className="flex gap-2 mb-4">
        <FilterChip active={filter === ''} onClick={() => setFilter('')}>Todos</FilterChip>
        {STATUSES.map((s) => <FilterChip key={s.v} active={filter === s.v} onClick={() => setFilter(s.v)}>{s.label}</FilterChip>)}
      </div>

      {loading ? (
        <div className="bg-white p-10 rounded-xl text-center text-gray-500">Carregando...</div>
      ) : leads.length === 0 ? (
        <div className="bg-white p-10 rounded-xl text-center text-gray-500">Nenhum lead neste filtro.</div>
      ) : (
        <div className="grid gap-3">
          {leads.map((l) => (
            <div key={l.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:border-[#f6c34a] transition-colors">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <div className="font-bold text-[#0e2a47]">{l.name}</div>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-600 mt-1">
                    <a className="flex items-center gap-1 hover:text-[#0e2a47]" href={`mailto:${l.email}`}><Mail size={14} /> {l.email}</a>
                    {l.phone && <a className="flex items-center gap-1 hover:text-[#0e2a47]" href={`tel:${l.phone}`}><Phone size={14} /> {l.phone}</a>}
                    {l.product_name && <span className="flex items-center gap-1"><Package size={14} /> {l.product_name}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <select value={l.status} onChange={(e) => changeStatus(l.id, e.target.value)} className="text-xs border border-gray-200 rounded-full px-3 py-1.5 outline-none">
                    {STATUSES.map((s) => <option key={s.v} value={s.v}>{s.label}</option>)}
                  </select>
                  <button onClick={() => remove(l.id)} className="w-9 h-9 rounded-full hover:bg-red-50 text-red-500 grid place-items-center"><Trash2 size={16} /></button>
                </div>
              </div>
              <p className="text-sm text-gray-700 mt-3 bg-gray-50 rounded-lg p-3">{l.message}</p>
              <div className="text-[11px] text-gray-400 mt-2">
                {new Date(l.created_at).toLocaleString('pt-BR')} · fonte: {l.source}
              </div>
            </div>
          ))}
        </div>
      )}
      <Toaster />
    </div>
  );
};

const FilterChip = ({ active, onClick, children }) => (
  <button onClick={onClick} className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${active ? 'bg-[#0e2a47] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-[#0e2a47]'}`}>{children}</button>
);

export default AdminLeads;
