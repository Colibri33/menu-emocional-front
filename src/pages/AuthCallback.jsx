import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function AuthCallback() {
  const navigate = useNavigate()

  useEffect(() => {
    const recuperarSesion = async () => {
      await supabase.auth.getSession()
      navigate('/')
    }

    recuperarSesion()
  }, [navigate])

  return <p>Iniciando sesión...</p>
}