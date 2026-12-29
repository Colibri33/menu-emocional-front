import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
        setLoading(false)

        // Limpia la URL si llegan tokens o code después del login
        const hasHashTokens = window.location.hash.includes('access_token')
        const hasCode = window.location.search.includes('code=')

        if (hasHashTokens || hasCode) {
          window.history.replaceState({}, document.title, window.location.pathname)
        }
      }
    )

    const cargarSesion = async () => {
      const { data, error } = await supabase.auth.getSession()

      if (error) {
        console.error('Error obteniendo sesión:', error.message)
      }

      setUser(data?.session?.user ?? null)
      setLoading(false)
    }

    cargarSesion()

    return () => subscription.unsubscribe()
  }, [])

  const loginConGoogle = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        // Debe ser TU FRONTEND, no el backend ni el callback de Supabase
        redirectTo: `${window.location.origin}/auth/callback`,
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
        },
      },
    })

    if (error) {
      console.error('Error con Google login:', error.message)
    }

    return { data, error }
  }

  const registrarse = async (email, password, datos = {}) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: datos,
      },
    })

    if (error) {
      console.error('Error al registrarse:', error.message)
    }

    return { data, error }
  }

  const iniciarSesion = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      console.error('Error al iniciar sesión:', error.message)
    }

    return { data, error }
  }

  const cerrarSesion = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
      console.error('Error al cerrar sesión:', error.message)
      return { error }
    }

    setUser(null)
    return { error: null }
  }

  const actualizarPerfil = async (datos) => {
    const { data, error } = await supabase.auth.updateUser({
      data: datos,
    })

    if (error) {
      console.error('Error actualizando perfil:', error.message)
      return { data: null, error }
    }

    setUser(prev => ({
      ...prev,
      user_metadata: {
        ...prev?.user_metadata,
        ...datos,
      },
    }))

    return { data, error }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginConGoogle,
        registrarse,
        iniciarSesion,
        cerrarSesion,
        actualizarPerfil,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)