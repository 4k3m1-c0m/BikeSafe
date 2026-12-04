import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Dashboard from './pages/Dashboard'
import NovoRegistro from './pages/NovoRegistro'

export default function App() {
  const { user, loading } = useAuth()
  if (loading) return <div className="grid min-h-screen place-items-center text-forest-800">Carregando BikeSafe...</div>
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace/> : <Login/>}/>
      <Route path="/cadastro" element={user ? <Navigate to="/" replace/> : <Cadastro/>}/>
      <Route element={<ProtectedRoute/>}>
        <Route path="/" element={<Dashboard/>}/>
        <Route path="/novo-registro" element={<NovoRegistro/>}/>
      </Route>
      <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace/>}/>
    </Routes>
  )
}
