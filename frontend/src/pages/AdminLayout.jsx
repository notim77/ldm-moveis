import React, { useEffect, useState } from 'react';
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Package, MessageSquare, LogOut, LayoutDashboard, Home, FileText } from 'lucide-react';
import { Button } from '../components/ui/button';

const AdminLayout = () => {
  const nav = useNavigate();
  const loc = useLocation();
  const token = localStorage.getItem('ldm_token');
  const email = localStorage.getItem('ldm_email');
  const [checked, setChecked] = useState(false);

  useEffect(() => { setChecked(true); }, []);
  if (!token) return <Navigate to="/admin/login" replace />;
  if (!checked) return null;

  const logout = () => {
    localStorage.removeItem('ldm_token');
    localStorage.removeItem('ldm_email');
    nav('/admin/login');
  };

  const links = [
    { to: '/admin', I: LayoutDashboard, label: 'Dashboard', exact: true },
    { to: '/admin/produtos', I: Package, label: 'Produtos' },
    { to: '/admin/leads', I: MessageSquare, label: 'Leads / Orçamentos' },
    { to: '/admin/blog', I: FileText, label: 'Blog / Posts' },
  ];

  return (
    <div className="min-h-screen bg-[#f7f7f9] grid grid-cols-1 md:grid-cols-[240px_1fr]" style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}>
      <aside className="bg-[#0e2a47] text-white md:sticky md:top-0 md:h-screen flex md:flex-col">
        <div className="p-5 border-b border-white/10 flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-[#f6c34a] text-[#0e2a47] grid place-items-center font-black">LDM</div>
          <div className="leading-tight"><div className="font-bold">Admin</div><div className="text-[11px] text-white/60">LDM Móveis</div></div>
        </div>
        <nav className="flex-1 p-3 flex md:block gap-1 overflow-x-auto">
          {links.map((l) => {
            const active = l.exact ? loc.pathname === l.to : loc.pathname.startsWith(l.to);
            return (
              <Link key={l.to} to={l.to} className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm whitespace-nowrap mb-1 ${active ? 'bg-[#f6c34a] text-[#0e2a47] font-bold' : 'text-white/80 hover:bg-white/10'}`}>
                <l.I size={16} /> {l.label}
              </Link>
            );
          })}
          <Link to="/" className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:bg-white/10 mt-2"><Home size={16}/> Ver site</Link>
        </nav>
        <div className="p-4 border-t border-white/10">
          <div className="text-xs text-white/60 truncate">{email}</div>
          <Button onClick={logout} variant="outline" className="w-full mt-2 border-white/30 bg-transparent text-white hover:bg-white/10 rounded-full h-9"><LogOut size={14} className="mr-2" /> Sair</Button>
        </div>
      </aside>
      <main className="p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
