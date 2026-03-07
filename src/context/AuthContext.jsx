import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Primero escuchar cambios — esto captura el OAuth redirect
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)

      if (event === 'SIGNED_IN') {
        if (window.location.hash.includes('access_token')) {
          window.history.replaceState(null, '', window.location.pathname)
        }
      }
    })

    // Luego verificar sesión existente
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const loginConGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: 'https://menu-emocional-back.onrender.com',
        redirectTo: 'https://qukdeawuwkwfpnqsbrss.supabase.co/auth/v1/callback',
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
        }
      }
    })
  }

  const registrarse = async (email, password) =>
    supabase.auth.signUp({ email, password })

  const iniciarSesion = async (email, password) =>
    supabase.auth.signInWithPassword({ email, password })

  const cerrarSesion = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  const actualizarPerfil = async (datos) => {
    const { error } = await supabase.auth.updateUser({ data: datos })
    if (!error) setUser(prev => ({
      ...prev,
      user_metadata: { ...prev.user_metadata, ...datos }
    }))
    return { error }
  }

  return (
    <AuthContext.Provider value={{
      user, loading,
      loginConGoogle, registrarse, iniciarSesion,
      cerrarSesion, actualizarPerfil
    }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
