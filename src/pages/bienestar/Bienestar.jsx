import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { BIENESTAR, LUGARES_AYUDA, DIAGNOSTICOS, MENU } from '../../lib/data'
import { useAuth } from '../../context/AuthContext'
import { useDiagnosis } from '../../hooks/useDiagnosis'
import Navbar from '../../components/Navbar'
import ThreeBackground from '../../components/ThreeBackground'
import './Bienestar.css'

const MOOD_LABELS = {
  feliz: 'Alegre', tranquilo: 'Tranquilo', ansioso: 'Ansioso',
  agotado: 'Agotado', triste: 'Triste', estresado: 'Estresado'
}

const MOOD_DIMENSIONES = {
  feliz:     { emocion: { label: 'Estable', color: '#7A9E7A' }, energia: { label: 'Alta', color: '#D4A853' }, estres: { label: 'Bajo', color: '#7A9E7A' } },
  tranquilo: { emocion: { label: 'Estable', color: '#7A9E7A' }, energia: { label: 'Media', color: '#D4A853' }, estres: { label: 'Bajo', color: '#6B8FAB' } },
  ansioso:   { emocion: { label: 'Agitada', color: '#E07A45' }, energia: { label: 'Alta', color: '#D4A853' }, estres: { label: 'Alto', color: '#C43A2A' } },
  agotado:   { emocion: { label: 'Baja', color: '#8A7968' }, energia: { label: 'Baja', color: '#8A7968' }, estres: { label: 'Medio', color: '#E07A45' } },
  triste:    { emocion: { label: 'Sensible', color: '#6B8FAB' }, energia: { label: 'Baja', color: '#8A7968' }, estres: { label: 'Medio', color: '#E07A45' } },
  estresado: { emocion: { label: 'Tensa', color: '#C43A2A' }, energia: { label: 'Dispersa', color: '#E07A45' }, estres: { label: 'Alto', color: '#C43A2A' } },
}

const ACTIVIDADES = {
  feliz:     [{ label: 'Salir a caminar', tiempo: '20 min' }, { label: 'Conectar con alguien', tiempo: '15 min' }, { label: 'Escribir lo bueno', tiempo: '5 min' }],
  tranquilo: [{ label: 'Respiración profunda', tiempo: '5 min' }, { label: 'Leer antes de dormir', tiempo: '20 min' }, { label: 'Planear algo ilusionante', tiempo: '10 min' }],
  ansioso:   [{ label: 'Técnica 5-4-3-2-1', tiempo: '3 min' }, { label: 'Respiración cuadrada', tiempo: '4 min' }, { label: 'Escribir preocupaciones', tiempo: '10 min' }],
  agotado:   [{ label: 'Yoga suave', tiempo: '10 min' }, { label: 'Sin pantallas', tiempo: '30 min' }, { label: 'Hidratarte bien', tiempo: 'Ahora' }],
  triste:    [{ label: 'Caminar al aire libre', tiempo: '10 min' }, { label: 'Escuchar música', tiempo: '20 min' }, { label: 'Hablar con alguien', tiempo: '—' }],
  estresado: [{ label: 'Box breathing', tiempo: '4 min' }, { label: 'Pausa activa', tiempo: '5 min' }, { label: 'Lista de urgencias reales', tiempo: '5 min' }],
}

const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

export default function Bienestar() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { obtenerHistorial } = useDiagnosis()
  const [historial, setHistorial] = useState([])
  const [moodActivo, setMoodActivo] = useState(state?.mood || 'tranquilo')

  useEffect(() => {
    if (user) obtenerHistorial().then(setHistorial)
  }, [user])

  const diag = DIAGNOSTICOS[moodActivo]
  const bw = BIENESTAR[moodActivo]
  const plato = MENU.find(p => p.id === diag.plato_id)
  const dims = MOOD_DIMENSIONES[moodActivo]
  const actividades = ACTIVIDADES[moodActivo]

  // Mini historial de la semana (últimos 7 registros)
  const semana = historial.slice(0, 7).reverse()

  return (
    <div className="bw-page">
      <ThreeBackground mood={moodActivo} />
      <Navbar />

      <div className="bw-wrapper">

        {/* Saludo */}
        <motion.div className="bw-saludo"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}>
          <h1>
            {user ? `Hola ${user.user_metadata?.nombre || user.user_metadata?.full_name?.split(' ')[0] || 'tú'},` : 'Hola,'}
            <br /><span className="bw-saludo-sub">¿Cómo te sientes hoy?</span>
          </h1>
        </motion.div>

        {/* Fila principal */}
        <div className="bw-main-row">

          {/* Card estado emocional */}
          <motion.div className="bw-card bw-card-estado"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}>
            <div className="bw-estado-header">
              <span className="bw-label-chip">Tu Estado Actual</span>
            </div>

            <h2 className="bw-estado-titulo" style={{ color: diag.color }}>
              {MOOD_LABELS[moodActivo]}
            </h2>
            <p className="bw-estado-desc">{diag.titulo}</p>

            {/* Barras de dimensiones */}
            <div className="bw-progress-bars">
              {[
                { label: 'Emoción', valor: 70 },
                { label: 'Energía', valor: 50 },
                { label: 'Calma', valor: 80 },
              ].map((b, i) => (
                <div key={b.label} className="bw-prog-item">
                  <motion.div className="bw-prog-fill"
                    style={{ background: diag.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${b.valor}%` }}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.8, ease: 'easeOut' }} />
                </div>
              ))}
            </div>

            {/* Dimensiones */}
            <div className="bw-dims">
              {[
                { icon: '◈', label: 'Emoción', val: dims.emocion },
                { icon: '◉', label: 'Energía', val: dims.energia },
                { icon: '◌', label: 'Estrés', val: dims.estres },
              ].map(d => (
                <div key={d.label} className="bw-dim">
                  <span className="bw-dim-icon" style={{ color: d.val.color }}>{d.icon}</span>
                  <span className="bw-dim-label">{d.label}</span>
                  <span className="bw-dim-val" style={{ color: d.val.color, borderColor: `${d.val.color}30` }}>{d.val.label}</span>
                </div>
              ))}
            </div>

            <p className="bw-basado">Basado en tu último diagnóstico</p>

            {/* Selector de mood */}
            <div className="bw-mood-selector">
              {Object.entries(MOOD_LABELS).map(([m, label]) => (
                <button key={m}
                  className={`bw-mood-btn ${m === moodActivo ? 'bw-mood-active' : ''}`}
                  style={m === moodActivo ? { background: diag.color, borderColor: diag.color } : {}}
                  onClick={() => setMoodActivo(m)}>
                  {label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Card recomendación protagonista */}
          <motion.div className="bw-card bw-card-plato"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            style={{ background: `linear-gradient(160deg, #1A1512 0%, #2A1F18 60%)` }}>
            <div className="bw-plato-overlay" style={{ background: `radial-gradient(ellipse at top right, ${diag.color}35 0%, transparent 65%)` }} />

            <div className="bw-plato-content">
              <div className="bw-plato-badge">
                <span className="bw-badge-dot" style={{ background: diag.color }} />
                Recomendado para ti hoy
              </div>

              <h2 className="bw-plato-nombre">{plato?.nombre}</h2>
              <p className="bw-plato-desc">{plato?.descripcion}</p>

              <div className="bw-plato-beneficios">
                {['Nutre tu estado emocional', 'Ingredientes frescos', 'Receta colombiana'].map(b => (
                  <div key={b} className="bw-beneficio">
                    <span className="bw-beneficio-check" style={{ background: diag.color }}>✓</span>
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              <motion.button className="bw-plato-btn"
                style={{ background: diag.color }}
                onClick={() => navigate('/tienda', { state: { mood: moodActivo } })}
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}>
                Ver en el menú →
              </motion.button>
            </div>

            {plato?.foto && (
              <div className="bw-plato-img-wrap">
                <img src={plato.foto} alt={plato.nombre} className="bw-plato-img" />
              </div>
            )}
          </motion.div>
        </div>

        {/* Fila secundaria */}
        <div className="bw-secondary-row">

          {/* Frase — más pequeña */}
          <motion.div className="bw-card bw-card-frase"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}>
            <span className="bw-frase-eyebrow">Frase del día</span>
            <blockquote className="bw-frase-texto">"{bw.frase}"</blockquote>
          </motion.div>

          {/* Pequeños gestos */}
          <motion.div className="bw-card bw-card-gestos"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}>
            <h3 className="bw-gestos-titulo">Pequeños gestos <span style={{ color: diag.color }}>para hoy</span></h3>
            <div className="bw-gestos-lista">
              {actividades.map((act, i) => (
                <motion.div key={act.label} className="bw-gesto"
                  initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.08 }}>
                  <div className="bw-gesto-num" style={{ background: `${diag.color}18`, color: diag.color }}>{i + 1}</div>
                  <span className="bw-gesto-label">{act.label}</span>
                  <span className="bw-gesto-tiempo" style={{ background: `${diag.color}15`, color: diag.color }}>{act.tiempo}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Mini historial visual */}
          <motion.div className="bw-card bw-card-historial"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}>
            <h3 className="bw-hist-titulo">Tu bienestar <span style={{ color: diag.color }}>esta semana</span></h3>

            {semana.length > 0 ? (
              <>
                <div className="bw-hist-grafica">
                  {semana.map((item, i) => {
                    const d = DIAGNOSTICOS[item.mood]
                    const h = Math.max(20, item.puntaje * 0.8)
                    return (
                      <div key={item.id} className="bw-hist-barra-wrap">
                        <motion.div className="bw-hist-barra"
                          style={{ height: `${h}%`, background: d?.gradiente }}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: 0.6 + i * 0.07, duration: 0.6, ease: 'easeOut' }} />
                        <span className="bw-hist-dia">{DIAS[new Date(item.created_at).getDay()]}</span>
                      </div>
                    )
                  })}
                </div>
                <div className="bw-hist-footer">
                  <span>Tu emoción más frecuente:</span>
                  <span className="bw-hist-mood-chip" style={{ background: `${DIAGNOSTICOS[historial[0]?.mood]?.color}20`, color: DIAGNOSTICOS[historial[0]?.mood]?.color }}>
                    {MOOD_LABELS[historial[0]?.mood] || '—'}
                  </span>
                </div>
              </>
            ) : (
              <div className="bw-hist-empty">
                <p>Haz tu primer diagnóstico para ver tu evolución aquí</p>
                <button className="bw-hist-empty-btn" onClick={() => navigate('/formulario')}>
                  Hacer diagnóstico
                </button>
              </div>
            )}
          </motion.div>
        </div>

        {/* Recursos Colombia */}
        <motion.div className="bw-recursos"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          <div className="bw-recursos-header">
            <h2 className="bw-recursos-titulo">Apoyo profesional en Colombia</h2>
            <p className="bw-recursos-sub">Líneas gratuitas y centros de escucha disponibles para ti</p>
          </div>
          <div className="bw-recursos-grid">
            {LUGARES_AYUDA.map((lugar, i) => (
              <motion.div key={lugar.nombre} className="bw-recurso"
                initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 + i * 0.06 }}
                whileHover={{ y: -4 }}>
                {lugar.gratuito && <span className="bw-recurso-free">Gratis</span>}
                <h4 className="bw-recurso-nombre">{lugar.nombre}</h4>
                <span className="bw-recurso-tipo">{lugar.tipo}</span>
                <p className="bw-recurso-desc">{lugar.descripcion}</p>
                <div className="bw-recurso-footer">
                  {lugar.telefono && <a href={`tel:${lugar.telefono}`} className="bw-recurso-tel">{lugar.telefono}</a>}
                  {lugar.url && <a href={lugar.url} target="_blank" rel="noopener noreferrer" className="bw-recurso-link">Ver más →</a>}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  )
}
