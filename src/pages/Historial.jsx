import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useDiagnosis } from '../hooks/useDiagnosis'
import { DIAGNOSTICOS } from '../lib/data'
import Navbar from '../components/Navbar'
import ThreeBackground from '../components/ThreeBackground'
import './Historial.css'

const MOOD_LABELS = {
  feliz: 'Alegre', tranquilo: 'Tranquilo', ansioso: 'Ansioso',
  agotado: 'Agotado', triste: 'Triste', estresado: 'Estresado'
}

const DIAS_CORTOS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']

function formatFecha(iso) {
  const d = new Date(iso)
  const hoy = new Date()
  const diff = Math.floor((hoy - d) / 86400000)
  if (diff === 0) return 'Hoy'
  if (diff === 1) return 'Ayer'
  return d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })
}

export default function Historial() {
  const { user } = useAuth()
  const { obtenerHistorial } = useDiagnosis()
  const navigate = useNavigate()
  const [historial, setHistorial] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) { setLoading(false); return }
    obtenerHistorial().then(data => { setHistorial(data); setLoading(false) })
  }, [user])

  // Stats
  const moodCounts = historial.reduce((acc, d) => {
    acc[d.mood] = (acc[d.mood] || 0) + 1; return acc
  }, {})
  const moodMasFrecuente = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]
  const promedio = historial.length
    ? Math.round(historial.reduce((s, d) => s + d.puntaje, 0) / historial.length)
    : 0
  const semana = historial.slice(0, 7).reverse()
  const total = historial.length

  if (!user) return (
    <div className="hist-page">
      <Navbar />
      <div className="hist-no-auth">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <h2>Tu historial <span className="hist-script">emocional</span></h2>
          <p>Inicia sesión para guardar tus diagnósticos y ver tu evolución.</p>
          <button className="btn-primary" onClick={() => navigate('/auth')}>Entrar o registrarse</button>
        </motion.div>
      </div>
    </div>
  )

  return (
    <div className="hist-page">
      <ThreeBackground mood="default" />
      <Navbar />

      {/* Hero */}
      <div className="hist-hero">
        <div className="hist-hero-left">
          <motion.h1 className="hist-hero-titulo"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>
            Tu historial<br />
            <span className="hist-script">emocional</span>
          </motion.h1>
          <motion.p className="hist-hero-sub"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}>
            Un pequeño resumen de tu bienestar.
          </motion.p>
        </div>
        <div className="hist-hero-right">
          {/* Ilustración con SVG/CSS abstracta */}
          <div className="hist-ilustracion">
            <div className="ilus-circulo-grande" />
            <div className="ilus-circulo-chico" />
            <div className="ilus-lineas">
              {[40, 65, 80, 55, 70, 85, 60].map((h, i) => (
                <motion.div key={i} className="ilus-barra"
                  style={{ height: `${h}%`, background: i % 2 === 0 ? '#7A9E7A' : '#D4A853' }}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 0.4 + i * 0.07, duration: 0.6 }} />
              ))}
            </div>
            <div className="ilus-smile">
              <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                <circle cx="26" cy="26" r="26" fill="#E8F4EA"/>
                <circle cx="19" cy="22" r="3" fill="#7A9E7A"/>
                <circle cx="33" cy="22" r="3" fill="#7A9E7A"/>
                <path d="M17 31 Q26 40 35 31" stroke="#7A9E7A" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="hist-body">
        {loading ? (
          <div className="hist-loading">
            <motion.div className="hist-spinner"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} />
            <p>Cargando tu historial...</p>
          </div>
        ) : historial.length === 0 ? (
          <div className="hist-vacio">
            <h3>Aún no tienes diagnósticos</h3>
            <p>Haz tu primer diagnóstico emocional para empezar a ver tu evolución aquí.</p>
            <button className="btn-primary" onClick={() => navigate('/formulario')}>
              Hacer mi primer diagnóstico
            </button>
          </div>
        ) : (
          <>
            {/* Fila de stats */}
            <div className="hist-stats-row">

              {/* Promedio emocional */}
              <motion.div className="hist-card hist-card-promedio"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}>
                <div className="hp-icon" style={{ background: moodMasFrecuente ? `${DIAGNOSTICOS[moodMasFrecuente[0]]?.color}20` : '#E8F4EA' }}>
                  <div className="hp-icon-inner" style={{ background: moodMasFrecuente ? DIAGNOSTICOS[moodMasFrecuente[0]]?.gradiente : '#7A9E7A' }} />
                </div>
                <div>
                  <p className="hp-eyebrow">Tu promedio emocional</p>
                  <h2 className="hp-mood" style={{ color: moodMasFrecuente ? DIAGNOSTICOS[moodMasFrecuente[0]]?.color : '#7A9E7A' }}>
                    {moodMasFrecuente ? MOOD_LABELS[moodMasFrecuente[0]] : '—'}
                  </h2>
                  <p className="hp-predominante">Estado predominante: <strong style={{ color: DIAGNOSTICOS[moodMasFrecuente?.[0]]?.color }}>{moodMasFrecuente ? MOOD_LABELS[moodMasFrecuente[0]] : '—'}</strong></p>
                </div>

                <div className="hp-desglose">
                  {Object.entries(moodCounts).slice(0, 3).map(([mood, count]) => (
                    <div key={mood} className="hp-desglose-item">
                      <span className="hp-dot" style={{ background: DIAGNOSTICOS[mood]?.color }} />
                      <span>{count} {count === 1 ? 'día' : 'días'} {MOOD_LABELS[mood].toLowerCase()}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Tendencias */}
              <motion.div className="hist-card hist-card-tendencias"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}>
                <h3 className="ht-titulo">Tus tendencias <span style={{ color: '#C4632A' }}>emocionales</span></h3>
                <p className="ht-periodo">Últimos {total} diagnósticos</p>

                <div className="ht-barras">
                  {Object.entries(moodCounts)
                    .sort((a, b) => b[1] - a[1])
                    .map(([mood, count], i) => {
                      const pct = Math.round((count / total) * 100)
                      return (
                        <div key={mood} className="ht-barra-row">
                          <motion.div className="ht-barra-fill"
                            style={{ background: DIAGNOSTICOS[mood]?.gradiente }}
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ delay: 0.4 + i * 0.1, duration: 0.9, ease: 'easeOut' }} />
                          <span className="ht-pct">{pct}%</span>
                          <span className="ht-pct-label" style={{ color: DIAGNOSTICOS[mood]?.color }}>
                            {count} {count === 1 ? 'vez' : 'veces'}
                          </span>
                        </div>
                      )
                    })}
                </div>

                {/* Mini gráfica de días */}
                <div className="ht-semana">
                  {semana.map((item, i) => {
                    const d = DIAGNOSTICOS[item.mood]
                    return (
                      <div key={item.id} className="ht-dia-col">
                        <motion.div className="ht-dia-barra"
                          style={{ background: d?.color, height: `${Math.max(20, item.puntaje * 0.9)}%` }}
                          initial={{ height: 0 }}
                          animate={{ height: `${Math.max(20, item.puntaje * 0.9)}%` }}
                          transition={{ delay: 0.5 + i * 0.07, duration: 0.6 }} />
                        <span className="ht-dia-label">{DIAS_CORTOS[new Date(item.created_at).getDay()]}</span>
                      </div>
                    )
                  })}
                </div>

                <div className="ht-bienestar-global">
                  <span>Bienestar promedio</span>
                  <span className="ht-pct-global">{promedio}%</span>
                </div>
              </motion.div>
            </div>

            {/* Sesiones recientes */}
            <div className="hist-sesiones">
              <h2 className="hist-sesiones-titulo">Sesiones recientes</h2>
              <div className="hist-sesiones-grid">
                {historial.map((item, i) => {
                  const diag = DIAGNOSTICOS[item.mood]
                  return (
                    <motion.div key={item.id} className="hist-sesion-card"
                      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.07 }}
                      whileHover={{ y: -5, boxShadow: '0 16px 40px rgba(42,36,32,0.13)' }}>

                      <div className="hsc-top">
                        <div className="hsc-icon" style={{ background: `${diag?.color}20` }}>
                          <div className="hsc-icon-dot" style={{ background: diag?.gradiente }} />
                        </div>
                        <div>
                          <p className="hsc-fecha">{formatFecha(item.created_at)}</p>
                          <h3 className="hsc-mood" style={{ color: diag?.color }}>{MOOD_LABELS[item.mood]}</h3>
                        </div>
                        <div className="hsc-score-wrap">
                          <span className="hsc-score">{item.puntaje}%</span>
                          <span className="hsc-score-label">Bienestar</span>
                        </div>
                      </div>

                      <p className="hsc-titulo-diag">{diag?.titulo}</p>
                      <p className="hsc-plato">Sugerido: <strong>{item.plato_sugerido}</strong></p>

                      <button className="hsc-btn"
                        onClick={() => navigate('/bienestar', { state: { mood: item.mood } })}>
                        Ver consejos
                      </button>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
