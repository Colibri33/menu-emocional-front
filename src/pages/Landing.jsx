import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useDiagnosis } from '../hooks/useDiagnosis'
import { MENU } from '../lib/data'
import ThreeBackground from '../components/ThreeBackground'
import Navbar from '../components/Navbar'
import './Landing.css'

// Mezcla aleatoria cada vez que se carga la página
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5)
}

const PREGUNTAS = [
  {
    id: 'sueno', texto: '¿Cómo fue tu noche anoche?',
    sub: 'Respuesta sin ningún tipo de juicio — nos ayuda a recomendarte el plato ideal para ti.',
    opciones: [
      { label: 'Dormí muy bien', valor: 3 },
      { label: 'Me desperté varias veces', valor: 1 },
      { label: 'Casi no dormí', valor: 0 },
      { label: 'Sueños intensos', valor: 1 },
    ]
  },
  {
    id: 'energia', texto: '¿Cómo ha estado tu energía hoy?',
    sub: 'Respuesta sin ningún tipo de juicio — nos ayuda a recomendarte el plato ideal para ti.',
    opciones: [
      { label: 'Alta', valor: 3 },
      { label: 'Media', valor: 2 },
      { label: 'Baja', valor: 0 },
      { label: 'Irregular', valor: 1 },
    ]
  },
  {
    id: 'cuerpo', texto: '¿Cómo sientes tu cuerpo ahora mismo?',
    sub: 'Respuesta sin ningún tipo de juicio — nos ayuda a recomendarte el plato ideal para ti.',
    opciones: [
      { label: 'Liviano y bien', valor: 3 },
      { label: 'Tenso o apretado', valor: 1 },
      { label: 'Pesado y cansado', valor: 0 },
      { label: 'Inquieto', valor: 1 },
    ]
  },
  {
    id: 'pensamientos', texto: '¿Qué tipo de pensamientos han rondado hoy?',
    sub: 'Respuesta sin ningún tipo de juicio — nos ayuda a recomendarte el plato ideal para ti.',
    opciones: [
      { label: 'En paz, tranquilo', valor: 3 },
      { label: 'Mi mente no para', valor: 1 },
      { label: 'Pienso en algo que me preocupa', valor: 0 },
      { label: 'Me cuesta concentrarme', valor: 1 },
    ]
  },
  {
    id: 'social', texto: '¿Cómo te has sentido con la gente hoy?',
    sub: 'Respuesta sin ningún tipo de juicio — nos ayuda a recomendarte el plato ideal para ti.',
    opciones: [
      { label: 'Con ganas de conectar', valor: 3 },
      { label: 'Prefiero estar solo/a', valor: 2 },
      { label: 'Me costó tolerar a otros', valor: 1 },
      { label: 'Me siento solo/a', valor: 0 },
    ]
  },
  {
    id: 'tiempo', texto: '¿Cómo se ha sentido el tiempo hoy?',
    sub: 'Respuesta sin ningún tipo de juicio — nos ayuda a recomendarte el plato ideal para ti.',
    opciones: [
      { label: 'Voló, ocupado y bien', valor: 3 },
      { label: 'Eterno, no pasaba', valor: 0 },
      { label: 'Caótico, sin control', valor: 1 },
      { label: 'Normal, equilibrado', valor: 2 },
    ]
  },
  {
    id: 'color', texto: 'Si hoy fuera un color, ¿cuál sería?',
    sub: 'La primera respuesta que te llegue.',
    opciones: [
      { label: 'Amarillo — cálido, activo', valor: 3 },
      { label: 'Azul — tranquilo o melancólico', valor: 1 },
      { label: 'Negro — pesado, apagado', valor: 0 },
      { label: 'Verde — equilibrio natural', valor: 2 },
    ]
  },
]



export default function Landing() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { diagnosticar } = useDiagnosis()
  const [paso, setPaso] = useState(0)
  const [respuestas, setRespuestas] = useState({})
  const [seleccionado, setSeleccionado] = useState(null)
  const [activo, setActivo] = useState(false)

  // Fotos del menú real, mezcladas aleatoriamente cada carga
  const fotosMenu = useMemo(() => shuffle(MENU), [])
  const fotoHero = fotosMenu[0]
  const fotosSabias = fotosMenu[1]
  const fotosStack = fotosMenu.slice(2, 4)

  useEffect(() => {
    if (window.location.hash.includes('access_token')) {
      window.history.replaceState(null, '', '/')
    }
  }, [])

  const pregunta = PREGUNTAS[paso]

  const handleOpcion = async (valor, label) => {
    setSeleccionado(label)
    setTimeout(async () => {
      const nuevas = { ...respuestas, [pregunta.id]: { valor, label } }
      setRespuestas(nuevas)
      setSeleccionado(null)
      if (paso + 1 < PREGUNTAS.length) {
        setPaso(paso + 1)
      } else {
        const resultado = await diagnosticar(nuevas)
        navigate('/diagnostico', { state: { mood: resultado.mood, pct: resultado.pct, respuestas: nuevas } })
      }
    }, 280)
  }

  const handleSiguiente = () => {
    if (respuestas[pregunta.id] && paso + 1 < PREGUNTAS.length) setPaso(paso + 1)
  }

  return (
    <div className="landing">
      <ThreeBackground mood="default" />
      <Navbar />

      <div className="landing-wrapper">

        {/* Título centrado grande */}
        <motion.div className="landing-header"
          initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}>
          <h1 className="landing-titulo">¿Cómo te sientes hoy?</h1>
          <p className="landing-desc">
            Cuéntanos cómo ha sido tu día para recomendarte el plato ideal para ti.
          </p>
        </motion.div>

        {/* Layout central + derecha */}
        <div className="landing-body">

          {/* Columna central */}
          <div className="landing-centro">

            {!activo ? (
              /* Estado inicial — hero imagen + CTA */
              <motion.div className="hero-inicio"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}>
                <div className="hero-img-wrap">
                  <img
                    src={fotoHero.foto}
                    alt={fotoHero.nombre}
                    className="hero-img"
                  />
                  <div className="hero-img-overlay" />
                </div>

                <div className="hero-cta-bar">
                  <div>
                    <p className="hero-cta-label">Diagnóstico emocional gratuito</p>
                    <p className="hero-cta-sub">7 preguntas · 2 minutos</p>
                  </div>
                  <motion.button className="btn-comenzar"
                    onClick={() => setActivo(true)}
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}>
                    Comenzar →
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              /* Formulario activo */
              <motion.div className="formulario-wrap"
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>

                {/* Progress + contador */}
                <div className="form-progress-row">
                  <div className="form-progress-track">
                    <motion.div className="form-progress-fill"
                      animate={{ width: `${(paso / PREGUNTAS.length) * 100}%` }}
                      transition={{ duration: 0.4 }} />
                  </div>
                  <span className="form-counter">Pregunta {paso + 1} de {PREGUNTAS.length}</span>
                </div>

                {/* Pregunta card */}
                <AnimatePresence mode="wait">
                  <motion.div key={paso} className="pregunta-card"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.26 }}>

                    <h2 className="pregunta-texto">{pregunta.texto}</h2>

                    <div className="opciones-grid">
                      {pregunta.opciones.map((op) => (
                        <motion.button key={op.label}
                          className={`opcion-btn ${seleccionado === op.label ? 'opcion-sel' : ''} ${respuestas[pregunta.id]?.label === op.label ? 'opcion-marcada' : ''}`}
                          onClick={() => handleOpcion(op.valor, op.label)}
                          whileHover={{ scale: 1.03, y: -2 }}
                          whileTap={{ scale: 0.96 }}>
                          {op.label}
                        </motion.button>
                      ))}
                    </div>

                    <p className="pregunta-sub">{pregunta.sub}</p>
                  </motion.div>
                </AnimatePresence>

                {/* Navegación */}
                <div className="form-nav">
                  <motion.button className="btn-atras"
                    onClick={() => paso > 0 ? setPaso(paso - 1) : setActivo(false)}
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                    ← Atrás
                  </motion.button>
                  <motion.button className="btn-siguiente"
                    onClick={handleSiguiente}
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    Siguiente →
                  </motion.button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Columna derecha — card sabias que + fotos */}
          <motion.div className="landing-der"
            initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}>

            {/* Card sabías que */}
            <div className="sabias-card">
              <h3 className="sabias-titulo">¿Sabías que...?</h3>
              <p className="sabias-texto">Una buena comida puede mejorar tu estado de ánimo.</p>
              <div className="sabias-img-wrap">
                <img src={fotosSabias.foto} alt={fotosSabias.nombre} />
              </div>
            </div>

            {/* Fotos apiladas */}
            {fotosStack.map((plato, i) => (
              <motion.div key={plato.id} className="foto-stack"
                style={{ transform: `rotate(${i % 2 === 0 ? 2 : -2}deg)` }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}>
                <img src={plato.foto} alt={plato.nombre} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
