import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bike } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Cadastro() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [nome,setNome] = useState('')
  const [email,setEmail] = useState('')
  const [senha,setSenha] = useState('')
  const [error,setError] = useState('')
  const [message,setMessage] = useState('')
  const [busy,setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault(); setError(''); setMessage(''); setBusy(true)
    try {
      await signUp(nome,email,senha)
      setMessage('Cadastro realizado! Se a confirmação de e-mail estiver ativada no Supabase, confirme seu endereço antes de entrar.')
      setTimeout(() => navigate('/login'), 2200)
    } catch(err) { setError(err.message) }
    finally { setBusy(false) }
  }

  return (
    <main className="grid min-h-screen place-items-center px-5 py-10">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-soft">
        <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-lime-400 text-forest-950"><Bike/></div>
        <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">Faça parte da comunidade</p>
        <h1 className="mt-2 text-3xl font-black text-forest-950">Criar conta</h1>
        <label className="mt-7 block text-sm font-semibold">Nome</label>
        <input required value={nome} onChange={e=>setNome(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-emerald-700" placeholder="Seu nome"/>
        <label className="mt-5 block text-sm font-semibold">E-mail</label>
        <input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-emerald-700" placeholder="seu@email.com"/>
        <label className="mt-5 block text-sm font-semibold">Senha (mínimo de 6 caracteres)</label>
        <input required minLength={6} type="password" value={senha} onChange={e=>setSenha(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-emerald-700" placeholder="Crie uma senha"/>
        {error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {message && <p className="mt-4 rounded-xl bg-green-50 p-3 text-sm text-green-800">{message}</p>}
        <button disabled={busy} className="mt-7 w-full rounded-xl bg-forest-900 py-3.5 font-bold text-white disabled:opacity-50">{busy ? 'Criando...' : 'Cadastrar'}</button>
        <p className="mt-6 text-center text-sm text-slate-500">Já possui conta? <Link to="/login" className="font-bold text-emerald-800">Entrar</Link></p>
      </form>
    </main>
  )
}
