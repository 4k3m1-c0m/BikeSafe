import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Camera, CheckCircle2, MapPin, Upload } from 'lucide-react'
import Header from '../components/Header'
import { useAuth } from '../contexts/AuthContext'
import { isSupabaseConfigured } from '../lib/supabase'
import { takePhoto } from '../services/camera'
import { getCurrentLocation } from '../services/location'
import { notifyContribution } from '../services/notifications'
import { createRecord } from '../services/records'

export default function NovoRegistro() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [tipoPonto,setTipoPonto] = useState('Ciclovia')
  const [estadoPista,setEstadoPista] = useState('')
  const [photo,setPhoto] = useState('')
  const [location,setLocation] = useState(null)
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  const [success,setSuccess] = useState('')

  async function capture() {
    setError('')
    try { setPhoto(await takePhoto()) }
    catch(err) { setError(`Não foi possível abrir a câmera: ${err.message}`) }
  }
  async function locate() {
    setError('')
    try { setLocation(await getCurrentLocation()) }
    catch(err) { setError(`Não foi possível obter a localização. Verifique a permissão de GPS: ${err.message}`) }
  }
  async function submit(e) {
    e.preventDefault(); setError(''); setSuccess('')
    if (!isSupabaseConfigured) { setError('Configure o Supabase no arquivo .env antes de salvar.'); return }
    if (!photo || !location || !estadoPista.trim()) { setError('Tire uma foto, capture o GPS e preencha a descrição.'); return }
    setBusy(true)
    try {
      await createRecord({ userId: user.id, tipoPonto, estadoPista: estadoPista.trim(), photoDataUrl: photo, ...location })
      setSuccess('Contribuição salva com sucesso!')
      try { await notifyContribution() } catch (notificationError) { console.warn('Notificação não enviada:', notificationError) }
      setTimeout(() => navigate('/'), 1200)
    } catch(err) { setError(err.message) }
    finally { setBusy(false) }
  }

  return (
    <div className="min-h-screen"><Header/>
      <main className="mx-auto max-w-3xl px-5 py-8 sm:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-emerald-800"><ArrowLeft size={17}/> Voltar ao início</Link>
        <div className="mt-5"><p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Nova contribuição</p><h1 className="mt-2 text-3xl font-black text-forest-950">Registrar um ponto</h1><p className="mt-2 text-slate-500">Informe a situação encontrada na ciclovia ou no bicicletário.</p></div>
        <form onSubmit={submit} className="mt-7 space-y-6 rounded-3xl bg-white p-6 shadow-soft sm:p-8">
          <div><label className="block text-sm font-bold">Tipo de ponto</label><select value={tipoPonto} onChange={e=>setTipoPonto(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3"><option>Ciclovia</option><option>Bicicletário</option><option>Obstrução</option><option>Manutenção necessária</option></select></div>
          <div><label className="block text-sm font-bold">Descrição / estado do local</label><textarea required rows="3" value={estadoPista} onChange={e=>setEstadoPista(e.target.value)} placeholder="Ex.: buraco na pista, veículo bloqueando a ciclovia, bicicletário danificado..." className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 outline-emerald-700"/></div>
          <div><label className="block text-sm font-bold">Fotografia do local</label><div className="mt-2 rounded-2xl border border-dashed border-slate-300 p-4">
            {photo ? <img src={photo} alt="Prévia da foto capturada" className="max-h-64 w-full rounded-xl object-cover"/> : <div className="grid min-h-36 place-items-center text-center text-slate-400"><Camera size={32}/><p className="mt-2 text-sm">Nenhuma foto capturada</p></div>}
            <button type="button" onClick={capture} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-forest-900 px-4 py-3 font-bold text-white"><Camera size={18}/> {photo ? 'Tirar outra foto' : 'Abrir câmera e fotografar'}</button>
          </div></div>
          <div><label className="block text-sm font-bold">Localização GPS</label><div className="mt-2 rounded-2xl bg-slate-50 p-4">
            {location ? <div className="flex items-start gap-2 text-sm text-emerald-800"><CheckCircle2 size={19} className="mt-0.5 shrink-0"/><div><p className="font-bold">Localização capturada</p><p className="mt-1 break-all text-slate-600">Latitude: {location.latitude}</p><p className="break-all text-slate-600">Longitude: {location.longitude}</p></div></div> : <p className="text-sm text-slate-500">Toque no botão para obter as coordenadas do dispositivo.</p>}
            <button type="button" onClick={locate} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-800 px-4 py-3 font-bold text-emerald-900"><MapPin size={18}/> {location ? 'Atualizar localização' : 'Capturar localização GPS'}</button>
          </div></div>
          {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          {success && <p className="rounded-xl bg-green-50 p-3 text-sm text-green-800">{success}</p>}
          <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-lime-400 px-4 py-4 font-black text-forest-950 hover:bg-lime-300 disabled:opacity-50"><Upload size={18}/>{busy ? 'Enviando contribuição...' : 'Salvar contribuição'}</button>
          <p className="text-center text-xs text-slate-400">A foto será enviada ao bucket ciclovias-fotos e os dados serão gravados em pontos_ciclista.</p>
        </form>
      </main>
    </div>
  )
}
