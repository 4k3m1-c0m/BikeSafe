import { Bike, LogOut } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Header() {
  const { signOut, user } = useAuth()
  return (
    <header className="flex items-center justify-between gap-3 border-b border-emerald-950/10 bg-white px-5 py-4 sm:px-8">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-lime-400 text-forest-950"><Bike size={23}/></div>
        <div><p className="font-black tracking-tight text-forest-950">BikeSafe</p><p className="text-xs text-slate-500">Ciclovia colaborativa</p></div>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden max-w-36 truncate text-xs text-slate-500 sm:block">{user?.email}</span>
        <button onClick={signOut} className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold hover:bg-slate-50"><LogOut size={16}/> Sair</button>
      </div>
    </header>
  )
}
