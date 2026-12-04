import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, Bike, MapPin, Plus, RefreshCw, ShieldCheck } from 'lucide-react'
import Header from '../components/Header'
import { listRecords } from '../services/records'
import { isSupabaseConfigured } from '../lib/supabase'

export default function Dashboard() {
  const [records,setRecords] = useState([])
  const [error,setError] = useState('')
  const [loading,setLoading] = useState(true)

  async function load() {
    if (!isSupabaseConfigured) { setError('Configure o Supabase para carregar os registros.'); setLoading(false); return }
    setLoading(true); setError('')
    try { setRecords(await listRecords()) }
    catch(err) { setError(err.message) }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  return (
    <div className="min-h-screen">
      <Header/>
      <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
        <section className="overflow-hidden rounded-3xl bg-forest-950 p-7 text-white shadow-soft sm:p-10">
          <div className="max-w-2xl">
            <span className="rounded-full bg-lime-400/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-lime-300">Comunidade que pedala</span>
            <h1 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">Sua cidade, mais segura a cada pedalada.</h1>
            <p className="mt-3 max-w-xl leading-7 text-white/65">Encontre e registre condições de ciclovias, obstáculos e bicicletários para compartilhar informações com outros ciclistas.</p>
            <Link to="/novo-registro" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-lime-400 px-5 py-3 font-black text-forest-950 hover:bg-lime-300"><Plus size={19}/> Novo registro</Link>
          </div>
        </section>

        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm"><div className="flex items-center justify-between text-sm text-slate-500"><span>Registros encontrados</span><MapPin size={18}/></div><p className="mt-3 text-3xl font-black text-forest-950">{records.length}</p></div>
          <div className="rounded-2xl bg-white p-5 shadow-sm"><div className="flex items-center justify-between text-sm text-slate-500"><span>Projeto</span><Bike size={18}/></div><p className="mt-3 text-xl font-black text-forest-950">BikeSafe</p></div>
          <div className="rounded-2xl bg-white p-5 shadow-sm"><div className="flex items-center justify-between text-sm text-slate-500"><span>Contribuição</span><ShieldCheck size={18}/></div><p className="mt-3 text-xl font-black text-forest-950">Colaborativa</p></div>
        </div>

        <section className="mt-9">
          <div className="flex items-center justify-between gap-3"><div><h2 className="text-xl font-black text-forest-950">Pontos registrados</h2><p className="mt-1 text-sm text-slate-500">Contribuições salvas no mapa colaborativo.</p></div><button onClick={load} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold"><RefreshCw size={15}/> Atualizar</button></div>
          {error && <div className="mt-5 flex gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-900"><AlertTriangle size={18} className="shrink-0"/>{error}</div>}
          {loading ? <p className="py-10 text-center text-slate-500">Carregando registros...</p> :
            records.length === 0 ? <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><Bike size={32} className="mx-auto text-emerald-700"/><p className="mt-3 font-bold text-forest-950">Nenhum ponto cadastrado ainda</p><p className="mt-1 text-sm text-slate-500">Seja a primeira pessoa a contribuir!</p></div> :
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {records.map(record => <article key={record.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <img src={record.foto_url} alt="Foto do ponto registrado" className="h-48 w-full object-cover"/>
                <div className="p-5"><div className="flex items-center justify-between gap-2"><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">{record.tipo_ponto}</span><span className="text-xs text-slate-400">{new Date(record.criado_em).toLocaleDateString('pt-BR')}</span></div><p className="mt-3 font-bold text-forest-950">{record.estado_pista}</p><p className="mt-2 text-xs text-slate-500">GPS: {record.latitude.toFixed(5)}, {record.longitude.toFixed(5)}</p></div>
              </article>)}
            </div>
          }
        </section>
      </main>
    </div>
  )
}
