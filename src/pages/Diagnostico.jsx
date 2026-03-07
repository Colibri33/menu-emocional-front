import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { DIAGNOSTICOS, MENU } from '../lib/data'
import { useDiagnosis } from '../hooks/useDiagnosis'
import { useAuth } from '../context/AuthContext'
import ThreeBackground from '../components/ThreeBackground'
import Navbar from '../components/Navbar'
import './Diagnostico.css'

export default function Diagnostico() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { diagnosticar } = useDiagnosis()
  const [fase, setFase] = useState('cargando')
  const [resultado, setResultado] = useState(null)

  useEffect(() => {
    const run = async () => {
      if (state?.respuestas) {
        const r = await diagnosticar(state.respuestas)
        setResultado(r)
      } else if (state?.mood) {
        const mood = state.mood
        const diagnostico = DIAGNOSTICOS[mood]
        const plato = MENU.find(p => p.id === diagnostico.plato_id)
        setResultado({ mood, pct: state.pct || 0.6, diagnostico, plato })
      }
      setTimeout(() => setFase('listo'), 2400)
    }
    run()
  }, [])

  const mood = resultado?.mood || 'tranquilo'
  const diagnostico = resultado?.diagnostico || DIAGNOSTICOS[mood]
  const plato = resultado?.plato || MENU[0]
  const pct = resultado?.pct || 0.6

  return (
    <div className="diagnostico">
      <ThreeBackground mood={mood} />
      <Navbar />

      <AnimatePresence mode="wait">
        {fase === 'cargando' && (
          <motion.div key="loading" className="loading-screen" exit={{ opacity:0, scale:1.05 }}>
            <motion.div className="loading-orb"
              animate={{ scale:[1,1.25,1], opacity:[0.5,1,0.5], backgroundColor:['#C4632A','#D4A853','#7A9E7A','#C4632A'] }}
              transition={{ duration:2.2, repeat:Infinity }} />
            <motion.p className="loading-text"
              animate={{ opacity:[0.4,1,0.4] }} transition={{ duration:1.5, repeat:Infinity }}>
              Analizando cómo te sientes...
            </motion.p>
          </motion.div>
        )}

        {fase === 'listo' && resultado && (
          <motion.div key="result" className="result-container"
            initial={{ opacity:0, y:28 }} animate={{ opacity:1, y:0 }}>

            {/* Mood card */}
            <motion.div className="mood-card card"
              initial={{ scale:0.92 }} animate={{ scale:1 }}
              transition={{ delay:0.1, type:'spring', stiffness:120 }}>

              <div className="mood-icono" style={{ color: diagnostico.color }}>{diagnostico.icono}</div>
              <h1 className="mood-titulo">{diagnostico.titulo}</h1>
              <p className="mood-descripcion">{diagnostico.descripcion}</p>

              <div className="bienestar-bar-wrap">
                <span className="bienestar-label">Índice de bienestar</span>
                <div className="bienestar-track">
                  <motion.div className="bienestar-fill"
                    initial={{ width:0 }} animate={{ width:`${Math.round(pct * 100)}%` }}
                    transition={{ delay:0.6, duration:1.2 }}
                    style={{ background: diagnostico.gradiente }} />
                </div>
                <span className="bienestar-pct" style={{ color: diagnostico.color }}>
                  {Math.round(pct * 100)}%
                </span>
              </div>

              {!user && (
                <motion.p className="auth-nudge" initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1 }}>
                  <button onClick={() => navigate('/auth')}>Crea tu cuenta</button> para guardar este diagnóstico y ver tu evolución.
                </motion.p>
              )}
            </motion.div>

            {/* Plato card con foto real */}
            <motion.div className="plato-result-card card"
              initial={{ opacity:0, y:32 }} animate={{ opacity:1, y:0 }}
              transition={{ delay:0.3 }}>

              <div className="plato-result-header" style={{ background: diagnostico.gradiente }}>
                <span>Tu plato del alma hoy</span>
              </div>

              <div className="plato-result-body">
                <div className="plato-result-img-wrap">
                  <img src={plato.foto} alt={plato.nombre} className="plato-result-img" />
                  <div className="plato-result-overlay">
                    <span className="plato-result-precio">${plato.precio.toLocaleString('es-CO')} COP</span>
                  </div>
                </div>
                <div className="plato-result-info">
                  <div className="plato-result-cat">{plato.categoria}</div>
                  <h2 className="plato-result-nombre">{plato.nombre}</h2>
                  <p className="plato-result-desc">{plato.descripcion}</p>
                  <div className="plato-result-tags">
                    {plato.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </div>

              <div className="plato-result-actions">
                <motion.button className="btn-primary" whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
                  onClick={() => navigate('/tienda', { state:{ mood, platoSugerido: plato } })}>
                  Quiero este plato 🧡
                </motion.button>
                <button className="btn-secondary"
                  onClick={() => navigate('/bienestar', { state:{ mood } })}>
                  🌿 Ver tips de bienestar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
