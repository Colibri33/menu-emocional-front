import { motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import ThreeBackground from '../components/ThreeBackground'
import './Confirmacion.css'

export default function Confirmacion() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const nombre = state?.nombre || 'amigo/a'
  const total = state?.total || 0
  const items = state?.items || []

  return (
    <div className="conf-page">
      <ThreeBackground mood="feliz" />

      <div className="conf-wrapper">

        {/* Check animado */}
        <motion.div className="conf-check"
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 220, delay: 0.2 }}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M10 24L20 34L38 14" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>

        <motion.h1 className="conf-titulo"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}>
          ¡Pedido confirmado!
        </motion.h1>

        <motion.p className="conf-sub"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}>
          Gracias, <strong>{nombre}</strong>. Tu comida del alma está en camino.
        </motion.p>

        {/* Platos del pedido */}
        {items.length > 0 && (
          <motion.div className="conf-items"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}>
            {items.map(item => (
              <div key={item.id} className="conf-item">
                <img src={item.foto} alt={item.nombre} className="conf-item-foto" />
                <div className="conf-item-info">
                  <span className="conf-item-nombre">{item.nombre}</span>
                  <span className="conf-item-qty">× {item.cantidad}</span>
                </div>
                <span className="conf-item-precio">${(item.precio * item.cantidad).toLocaleString('es-CO')}</span>
              </div>
            ))}
          </motion.div>
        )}

        {/* Resumen */}
        <motion.div className="conf-resumen"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95 }}>
          <div className="conf-row">
            <span>Total pagado</span>
            <strong>${total.toLocaleString('es-CO')} COP</strong>
          </div>
          <div className="conf-row">
            <span>Tiempo estimado</span>
            <strong>35 – 50 minutos</strong>
          </div>
          <div className="conf-row">
            <span>Domicilio</span>
            <strong className="gratis">Gratis</strong>
          </div>
          <div className="conf-row conf-estado-row">
            <span>Estado</span>
            <span className="conf-estado-badge">Preparando tu pedido</span>
          </div>
        </motion.div>

        {/* Frase */}
        <motion.p className="conf-frase"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.15 }}>
          "Que cada bocado te recuerde que mereces cuidarte."
        </motion.p>

        {/* Acciones */}
        <motion.div className="conf-actions"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}>
          <motion.button className="btn-inicio"
            onClick={() => navigate('/')}
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            Volver al inicio
          </motion.button>
          <motion.button className="btn-nuevo"
            onClick={() => navigate('/formulario')}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            Nuevo diagnóstico
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
