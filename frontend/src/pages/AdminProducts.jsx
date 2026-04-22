import React, { useEffect, useState } from 'react';
import { api, listProducts, adminCreateProduct, adminUpdateProduct, adminDeleteProduct, listCategories } from '../lib/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../components/ui/dialog';
import { useToast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';
import { Plus, Edit, Trash2, Search, Star, StarOff, Eye, EyeOff } from 'lucide-react';

const emptyForm = { name: '', description: '', image: '', category: 'escritorio', sku: '', stock: 0, featured: false, active: true };

const AdminProducts = () => {
  const { toast } = useToast();
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [cats, setCats] = useState([]);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => { listCategories().then(setCats); }, []);

  const load = () => {
    setLoading(true);
    // Use admin-aware fetch via axios instance - but /products is public; need to include inactive too for admin
    api.get('/products', { params: { q, category: cat, page, limit: 20 } }).then((r) => setData(r.data)).finally(() => setLoading(false));
  };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [page, q, cat]);

  const openNew = () => { setEditing(null); setForm(emptyForm); setOpen(true); };
  const openEdit = (p) => {
    setEditing(p);
    setForm({ name: p.name, description: p.description || '', image: p.image, category: p.category, sku: p.sku || '', stock: p.stock || 0, featured: !!p.featured, active: p.active !== false });
    setOpen(true);
  };

  const save = async () => {
    try {
      if (editing) {
        await adminUpdateProduct(editing.id, form);
        toast({ title: 'Produto atualizado' });
      } else {
        await adminCreateProduct(form);
        toast({ title: 'Produto criado' });
      }
      setOpen(false); load();
    } catch (e) { toast({ title: 'Erro', description: e?.response?.data?.detail || 'Verifique os dados', variant: 'destructive' }); }
  };

  const remove = async (p) => {
    if (!window.confirm(`Excluir ${p.name}?`)) return;
    await adminDeleteProduct(p.id);
    toast({ title: 'Excluído' });
    load();
  };

  const toggleField = async (p, field) => {
    await adminUpdateProduct(p.id, { [field]: !p[field] });
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black text-[#0e2a47]">Produtos</h1>
          <p className="text-gray-500 text-sm">Total: {data.total}</p>
        </div>
        <Button onClick={openNew} className="bg-[#0e2a47] hover:bg-[#143b63] text-white rounded-full"><Plus size={16} className="mr-2" /> Novo produto</Button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Buscar por nome..." className="pl-9 h-10" />
        </div>
        <select value={cat} onChange={(e) => { setCat(e.target.value); setPage(1); }} className="border border-gray-200 rounded-lg px-3 h-10 text-sm">
          <option value="all">Todas as categorias</option>
          {cats.map((c) => <option key={c.slug} value={c.slug}>{c.label} ({c.count})</option>)}
        </select>
      </div>

      {loading ? (<div className="bg-white p-10 rounded-xl text-center text-gray-500">Carregando...</div>) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr><th className="text-left p-3">Imagem</th><th className="text-left p-3">Nome</th><th className="text-left p-3">Categoria</th><th className="text-left p-3">Estoque</th><th className="p-3">Dest</th><th className="p-3">Ativo</th><th className="p-3">Ações</th></tr>
              </thead>
              <tbody>
                {data.items.map((p) => (
                  <tr key={p.id} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="p-3"><img src={p.image} alt="" className="w-12 h-12 object-contain rounded bg-gray-50" /></td>
                    <td className="p-3 max-w-sm"><div className="font-semibold text-[#0e2a47] line-clamp-2">{p.name}</div><div className="text-[11px] text-gray-400">{p.slug}</div></td>
                    <td className="p-3 capitalize">{p.category.replace(/-/g, ' ')}</td>
                    <td className="p-3">{p.stock}</td>
                    <td className="p-3 text-center"><button onClick={() => toggleField(p, 'featured')} className={p.featured ? 'text-[#f6c34a]' : 'text-gray-300'}>{p.featured ? <Star size={18} fill="currentColor" /> : <StarOff size={18} />}</button></td>
                    <td className="p-3 text-center"><button onClick={() => toggleField(p, 'active')} className={p.active ? 'text-green-600' : 'text-gray-300'}>{p.active ? <Eye size={18} /> : <EyeOff size={18} />}</button></td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        <button onClick={() => openEdit(p)} className="w-8 h-8 rounded hover:bg-blue-50 text-blue-600 grid place-items-center"><Edit size={14} /></button>
                        <button onClick={() => remove(p)} className="w-8 h-8 rounded hover:bg-red-50 text-red-600 grid place-items-center"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between p-3 border-t text-sm">
            <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Anterior</Button>
            <span>Pág. {page} / {data.pages}</span>
            <Button size="sm" variant="outline" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Próxima</Button>
          </div>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader><DialogTitle>{editing ? 'Editar produto' : 'Novo produto'}</DialogTitle></DialogHeader>
          <div className="grid sm:grid-cols-2 gap-3">
            <Input placeholder="Nome do produto *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="sm:col-span-2" />
            <Input placeholder="URL da imagem *" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="sm:col-span-2" />
            {form.image && <img src={form.image} alt="" className="sm:col-span-2 h-40 object-contain bg-gray-50 rounded" />}
            <select className="border border-gray-200 rounded-lg h-10 px-3 text-sm" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {cats.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
            </select>
            <Input placeholder="SKU" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
            <Input type="number" placeholder="Estoque" value={form.stock} onChange={(e) => setForm({ ...form, stock: parseInt(e.target.value || '0', 10) })} />
            <div className="flex items-center gap-4 text-sm">
              <label className="flex items-center gap-1"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Destaque</label>
              <label className="flex items-center gap-1"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} /> Ativo</label>
            </div>
            <Textarea placeholder="Descrição" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="sm:col-span-2" />
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button><Button onClick={save} className="bg-[#0e2a47] text-white">Salvar</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <Toaster />
    </div>
  );
};

export default AdminProducts;
