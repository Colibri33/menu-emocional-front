import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PREGUNTAS } from '../lib/data'
import { useDiagnosis } from '../hooks/useDiagnosis'
import ThreeBackground from '../components/ThreeBackground'
import Navbar from '../components/Navbar'
import './Formulario.css'

export default function Formulario() {
  const [paso, setPaso] = useState(0)
  const [respuestas, setRespuestas] = useState({})
  const [seleccionado, setSeleccionado] = useState(null)
  const navigate = useNavigate()
  const { diagnosticar, loading } = useDiagnosis()

  const pregunta = PREGUNTAS[paso]
  const progreso = (paso / PREGUNTAS.length) * 100

  const handleOpcion = async (valor, opcionLabel) => {
    setSeleccionado(opcionLabel)

    setTimeout(async () => {
      const nuevas = { ...respuestas, [pregunta.id]: { valor, label: opcionLabel } }
      setRespuestas(nuevas)
      setSeleccionado(null)

      if (paso + 1 < PREGUNTAS.length) {
        setPaso(paso + 1)
      } else {
        // Llamar al hook que calcula mood Y guarda en Supabase
        const resultado = await diagnosticar(nuevas)
        navigate('/diagnostico', {
          state: {
            mood: resultado.mood,
            pct: resultado.pct,
            respuestas: nuevas,
          }
        })
      }
    }, 400)
  }

  return (
    <div className="formulario">
      <ThreeBackground mood="default" />
      <Navbar />

      {/* Progress bar */}
      <div className="progress-bar-container">
        <motion.div
          className="progress-bar-fill"
          animate={{ width: `${progreso}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
        <span className="progress-label">{paso} de {PREGUNTAS.length}</span>
      </div>

      {paso > 0 && (
        <button className="btn-back" onClick={() => setPaso(paso - 1)}>← Volver</button>
      )}

      <div className="formulario-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={paso}
            className="pregunta-card"
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -60, scale: 0.95 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <motion.div
              className="pregunta-emoji"
              animate={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              {pregunta.emoji || '✦'}
            </motion.div>

            <h2 className="pregunta-titulo">{pregunta.texto}</h2>
            <p className="pregunta-subtexto">{pregunta.subtexto}</p>

            <div className="opciones-grid">
              {pregunta.opciones.map((op, i) => (
                <motion.button
                  key={op.label}
                  className={`opcion-btn ${seleccionado === op.label ? 'opcion-selected' : ''}`}
                  onClick={() => !loading && handleOpcion(op.valor, op.label)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.35 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={loading}
                >
                  {op.label}
                  {seleccionado === op.label && (
                    <motion.span className="checkmark"
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}>
                      ✓
                    </motion.span>
                  )}
                </motion.button>
              ))}
            </div>

            {loading && (
              <motion.p className="formulario-loading"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                Analizando tus respuestas...
              </motion.p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
