import React, { useEffect, useState } from 'react';
import { adminListPosts, adminCreatePost, adminUpdatePost, adminDeletePost } from '../lib/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../components/ui/dialog';
import { useToast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';

const emptyForm = { title: '', excerpt: '', content: '', cover: '', category: 'dicas', author: 'Equipe LDM', tags: [], published: true };
const CATS = [
  { v: 'decoracao', l: 'Decoração' },
  { v: 'ergonomia', l: 'Ergonomia' },
  { v: 'escritorio', l: 'Escritório' },
  { v: 'relacionamentos', l: 'Relacionamentos' },
  { v: 'dicas', l: 'Dicas Gerais' },
];

const AdminPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const { toast } = useToast();

  const load = () => {
    setLoading(true);
    adminListPosts().then(setPosts).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(emptyForm); setOpen(true); };
  const openEdit = (p) => {
    setEditing(p);
    setForm({ title: p.title, excerpt: p.excerpt || '', content: p.content, cover: p.cover || '', category: p.category, author: p.author || 'Equipe LDM', tags: p.tags || [], published: !!p.published });
    setOpen(true);
  };
  const save = async () => {
    try {
      const payload = { ...form, tags: typeof form.tags === 'string' ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : form.tags };
      if (editing) { await adminUpdatePost(editing.id, payload); toast({ title: 'Post atualizado' }); }
      else { await adminCreatePost(payload); toast({ title: 'Post criado' }); }
      setOpen(false); load();
    } catch (e) { toast({ title: 'Erro ao salvar', description: e?.response?.data?.detail || '', variant: 'destructive' }); }
  };
  const remove = async (p) => { if (!window.confirm(`Excluir "${p.title}"?`)) return; await adminDeletePost(p.id); toast({ title: 'Excluído' }); load(); };
  const togglePublish = async (p) => { await adminUpdatePost(p.id, { published: !p.published }); load(); };

  return (
    <div>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black text-[#0e2a47]">Blog</h1>
          <p className="text-gray-500 text-sm">{posts.length} artigos</p>
        </div>
        <Button onClick={openNew} className="bg-[#0e2a47] hover:bg-[#143b63] text-white rounded-full"><Plus size={16} className="mr-2" /> Novo post</Button>
      </div>

      {loading ? (<div className="bg-white p-10 rounded-xl text-center text-gray-500">Carregando...</div>) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr><th className="text-left p-3">Capa</th><th className="text-left p-3">Título</th><th className="text-left p-3">Categoria</th><th className="p-3">Publicado</th><th className="p-3">Ações</th></tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="p-3"><div className="w-16 h-12 bg-gray-100 rounded overflow-hidden">{p.cover && <img src={p.cover} alt="" className="w-full h-full object-cover" />}</div></td>
                  <td className="p-3 max-w-md"><div className="font-semibold text-[#0e2a47] line-clamp-1">{p.title}</div><div className="text-[11px] text-gray-400">{p.slug}</div></td>
                  <td className="p-3 capitalize">{p.category}</td>
                  <td className="p-3 text-center"><button onClick={() => togglePublish(p)} className={p.published ? 'text-green-600' : 'text-gray-300'}>{p.published ? <Eye size={18} /> : <EyeOff size={18} />}</button></td>
                  <td className="p-3"><div className="flex gap-1"><button onClick={() => openEdit(p)} className="w-8 h-8 rounded hover:bg-blue-50 text-blue-600 grid place-items-center"><Edit size={14} /></button><button onClick={() => remove(p)} className="w-8 h-8 rounded hover:bg-red-50 text-red-600 grid place-items-center"><Trash2 size={14} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editing ? 'Editar post' : 'Novo post'}</DialogTitle></DialogHeader>
          <div className="grid sm:grid-cols-2 gap-3">
            <Input placeholder="Título *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="sm:col-span-2" />
            <Input placeholder="URL da capa" value={form.cover} onChange={(e) => setForm({ ...form, cover: e.target.value })} className="sm:col-span-2" />
            {form.cover && <img src={form.cover} alt="" className="sm:col-span-2 h-40 object-cover bg-gray-50 rounded" />}
            <select className="border border-gray-200 rounded-lg h-10 px-3 text-sm" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATS.map((c) => <option key={c.v} value={c.v}>{c.l}</option>)}
            </select>
            <Input placeholder="Autor" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
            <Input placeholder="Tags (separadas por vírgula)" value={Array.isArray(form.tags) ? form.tags.join(', ') : form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="sm:col-span-2" />
            <Textarea placeholder="Resumo (excerpt)" rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="sm:col-span-2" />
            <Textarea placeholder="Conteúdo (markdown: ## título, **negrito**, - item)" rows={12} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="sm:col-span-2 font-mono text-xs" />
            <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} /> Publicado (visível no site)</label>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button><Button onClick={save} className="bg-[#0e2a47] text-white">Salvar</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <Toaster />
    </div>
  );
};

export default AdminPosts;
