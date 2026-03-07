import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { calcularMood, DIAGNOSTICOS, MENU } from '../lib/data'
import { useAuth } from '../context/AuthContext'

export function useDiagnosis() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)

  const diagnosticar = async (respuestas) => {
    setLoading(true)
    try {
      const { mood, pct } = calcularMood(respuestas)
      const diagnostico = DIAGNOSTICOS[mood]
      const plato = MENU.find(p => p.id === diagnostico.plato_id)

      // Guardar en Supabase solo si hay usuario autenticado
      if (user?.id) {
        const insertData = {
          user_id: user.id,
          mood: mood,
          puntaje: Math.round(pct * 100),
          puntaje_max: 100,
          respuestas: respuestas,
          plato_sugerido: plato?.nombre || '',
        }

        const { error } = await supabase
          .from('diagnoses')
          .insert(insertData)

        if (error) {
          console.error('Error guardando diagnóstico:', error.message, error.details)
        } else {
          console.log('✅ Diagnóstico guardado correctamente')
        }
      } else {
        console.log('Usuario no autenticado, diagnóstico no guardado')
      }

      return { mood, pct, diagnostico, plato }
    } finally {
      setLoading(false)
    }
  }

  const obtenerHistorial = async () => {
    if (!user?.id) return []
    const { data, error } = await supabase
      .from('diagnoses')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(20)

    if (error) console.error('Error obteniendo historial:', error.message)
    return data || []
  }

  return { diagnosticar, obtenerHistorial, loading }
}
