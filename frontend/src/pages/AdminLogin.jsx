import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { login } from '../lib/api';
import { useToast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';
import { Lock, Mail } from 'lucide-react';

const AdminLogin = () => {
  const [email, setEmail] = useState('admin@ldmmoveis.com');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const r = await login(email, password);
      localStorage.setItem('ldm_token', r.access_token);
      localStorage.setItem('ldm_email', r.email);
      nav('/admin');
    } catch { toast({ title: 'Credenciais inválidas', variant: 'destructive' }); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-[#0e2a47] to-[#143b63] p-4" style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}>
      <form onSubmit={submit} className="w-full max-w-sm bg-white rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto rounded-xl bg-[#0e2a47] text-[#f6c34a] grid place-items-center font-black text-xl">LDM</div>
          <h1 className="text-2xl font-black text-[#0e2a47] mt-3">Painel Admin</h1>
          <p className="text-sm text-gray-500">LDM Móveis</p>
        </div>
        <div className="space-y-3">
          <div className="relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail" className="pl-10 h-11" />
          </div>
          <div className="relative">
            <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Senha" className="pl-10 h-11" />
          </div>
          <Button type="submit" disabled={loading} className="w-full bg-[#0e2a47] hover:bg-[#143b63] text-white rounded-full h-11">
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>
        </div>
      </form>
      <Toaster />
    </div>
  );
};

export default AdminLogin;
