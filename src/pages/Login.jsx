import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bike, LockKeyhole, Mail } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { isSupabaseConfigured } from '../lib/supabase'

export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault(); setError(''); setBusy(true)
    try { await signIn(email, password); navigate('/') }
    catch (err) { setError(err.message) }
    finally { setBusy(false) }
  }

  return (
    <main className="grid min-h-screen bg-forest-950 lg:grid-cols-2">
      <section className="relative hidden overflow-hidden p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full border-[50px] border-white/5"/>
        <div className="flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-lime-400 text-forest-950"><Bike size={28}/></div><span className="text-xl font-black">BikeSafe</span></div>
        <div className="relative max-w-lg"><p className="mb-4 text-sm font-bold uppercase tracking-[.25em] text-lime-400">Mobilidade melhor para todos</p><h1 className="text-5xl font-black leading-tight">Pedale com mais segurança pela cidade.</h1><p className="mt-5 text-lg leading-8 text-white/65">Registre obstáculos, compartilhe informações e ajude a construir caminhos melhores para quem pedala.</p></div>
        <p className="text-sm text-white/40">Mapeamento colaborativo de ciclovias e bicicletários.</p>
      </section>
      <section className="flex items-center justify-center bg-[#f5f7f3] px-5 py-12">
        <form onSubmit={handleSubmit} className="w-full max-w-md rounded-3xl bg-white p-7 shadow-soft sm:p-10">
          <div className="mb-8 lg:hidden"><div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-lime-400 text-forest-950"><Bike/></div><p className="text-xl font-black">BikeSafe Ciclovia</p></div>
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">Bem-vindo de volta</p>
          <h2 className="mt-2 text-3xl font-black text-forest-950">Entrar na conta</h2>
          <p className="mt-2 text-sm text-slate-500">Acesse para registrar e acompanhar pontos.</p>
          {!isSupabaseConfigured && <p className="mt-5 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no arquivo .env para ativar o acesso.</p>}
          <label className="mt-7 block text-sm font-semibold">E-mail</label>
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 px-3"><Mail size={18} className="text-slate-400"/><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="seu@email.com" className="w-full py-3 outline-none"/></div>
          <label className="mt-5 block text-sm font-semibold">Senha</label>
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 px-3"><LockKeyhole size={18} className="text-slate-400"/><input required type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Sua senha" className="w-full py-3 outline-none"/></div>
          {error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button disabled={busy} className="mt-7 w-full rounded-xl bg-forest-900 py-3.5 font-bold text-white transition hover:bg-forest-800 disabled:opacity-50">{busy ? 'Entrando...' : 'Entrar'}</button>
          <p className="mt-6 text-center text-sm text-slate-500">Ainda não tem conta? <Link to="/cadastro" className="font-bold text-emerald-800">Criar cadastro</Link></p>
        </form>
      </section>
    </main>
  )
}
