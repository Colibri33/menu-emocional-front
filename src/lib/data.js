// ─────────────────────────────────────────────────────────────────
// DATOS CENTRALES — Doña María
// 🤖 AI-READY: cada función marcada con [AI-SWAP] puede reemplazarse
// por una llamada a Claude API sin tocar el resto del código.
// ─────────────────────────────────────────────────────────────────

// Fotos reales de comida colombiana via Unsplash
export const MENU = [
  {
    id: 1,
    nombre: 'Ajiaco Bogotano',
    precio: 24000,
    foto:'/images/ajiaco.jpg',
    descripcion: 'Papa criolla, papa pastusa, guasca, pollo desmenuzado y crema de leche.',
    categoria: 'Caldos',
    tags: ['Reconfortante', 'Clásico'],
    mood_ideal: 'tranquilo',
    calorias: 380,
  },
  {
    id: 2,
    nombre: 'Bandeja Paisa',
    precio: 32000,
    foto: '/images/bandeja-paisa.jpg',
    descripcion: 'Fríjoles, chicharrón, chorizo, huevo frito, aguacate, arroz y arepa.',
    categoria: 'Platos fuertes',
    tags: ['Contundente', 'Completo'],
    mood_ideal: 'ansioso',
    calorias: 950,
  },
  {
    id: 3,
    nombre: 'Sancocho Trifásico',
    precio: 28000,
    foto: '/images/sancocho.jpg',
    descripcion: 'Tres carnes, maíz tierno, papa criolla y cilantro fresco.',
    categoria: 'Caldos',
    tags: ['Festivo', 'Tradicional'],
    mood_ideal: 'feliz',
    calorias: 520,
  },
  {
    id: 4,
    nombre: 'Caldo de Costilla',
    precio: 18000,
    foto: '/images/caldo-costilla.jpg',
    descripcion: 'Costilla de res, papa, cebolla larga y cilantro.',
    categoria: 'Caldos',
    tags: ['Nutritivo', 'Cálido'],
    mood_ideal: 'agotado',
    calorias: 290,
  },
  {
    id: 5,
    nombre: 'Tamales Tolimenses',
    precio: 22000,
    foto: '/images/tamales.jpg',
    descripcion: 'Masa de maíz, cerdo, pollo, arveja y zanahoria en hoja de plátano.',
    categoria: 'Especiales',
    tags: ['Ancestral', 'Paciente'],
    mood_ideal: 'estresado',
    calorias: 440,
  },
  {
    id: 6,
    nombre: 'Changua con Huevo',
    precio: 14000,
    foto: '/images/changua.jpg',
    descripcion: 'Leche, caldo de hueso, cilantro, calado y huevo pochado.',
    categoria: 'Caldos',
    tags: ['Suave', 'Nostálgico'],
    mood_ideal: 'triste',
    calorias: 210,
  },
  {
    id: 7,
    nombre: 'Fritanga Colombiana',
    precio: 36000,
    foto: '/images/fritanga.jpg',
    descripcion: 'Longaniza, rellena, morcilla, chunchulla y papa.',
    categoria: 'Platos fuertes',
    tags: ['Social', 'Festivo'],
    mood_ideal: 'feliz',
    calorias: 780,
  },
  {
    id: 8,
    nombre: 'Sopa de Lentejas',
    precio: 15000,
    foto: '/images/sopa-lentejas.jpg',
    descripcion: 'Lentejas guisadas con hogao, zanahoria y papas.',
    categoria: 'Sopas',
    tags: ['Nutritivo', 'Casero'],
    mood_ideal: 'tranquilo',
    calorias: 320,
  },
  {
    id: 9,
    nombre: 'Arroz con Leche',
    precio: 8000,
    foto: '/images/arroz-leche.jpg',
    descripcion: 'Arroz, leche entera, canela, panela y pizca de sal.',
    categoria: 'Postres',
    tags: ['Dulce', 'Nostálgico'],
    mood_ideal: 'triste',
    calorias: 280,
  },

  {
  id: 10,
  nombre: 'Brownie con Helado',
  precio: 16000,
  foto: '/images/brownie-con-helado.jpg',
  descripcion: 'Brownie tibio de chocolate con bola de helado de vainilla y salsa de caramelo.',
  categoria: 'Postres',
  tags: ['Reconfortante', 'Dulce'],
  mood_ideal: 'triste',
  calorias: 420,
},

]

// ─── Diagnósticos emocionales ────────────────────────────────────
export const DIAGNOSTICOS = {
  feliz: {
    titulo: 'Estás radiante hoy',
    descripcion: 'Tu energía está alta y tu mente está clara. Mereces celebrar ese estado con algo que lo eleve aún más.',
    color: '#D4A853',
    gradiente: 'linear-gradient(135deg, #D4A853, #E8C47A)',
    icono: '✦',
    plato_id: 3,
  },
  tranquilo: {
    titulo: 'En calma y equilibrio',
    descripcion: 'Tu ritmo interno está en paz. Un buen día para nutrirse con algo que mantenga ese equilibrio.',
    color: '#7A9E7A',
    gradiente: 'linear-gradient(135deg, #7A9E7A, #A8C5A8)',
    icono: '◈',
    plato_id: 1,
  },
  ansioso: {
    titulo: 'Tu mente está a mil',
    descripcion: 'Muchos pensamientos, mucha energía acumulada. Te recetamos algo que te ancle al momento presente.',
    color: '#E07A45',
    gradiente: 'linear-gradient(135deg, #E07A45, #F0A070)',
    icono: '◉',
    plato_id: 2,
  },
  agotado: {
    titulo: 'Tu cuerpo pide pausa',
    descripcion: 'Estás cargando mucho. Necesitas recargar con algo cálido, nutritivo y que te abrace por dentro.',
    color: '#8A7968',
    gradiente: 'linear-gradient(135deg, #8A7968, #B0A090)',
    icono: '◌',
    plato_id: 4,
  },
  triste: {
    titulo: 'Hoy el día pesó un poco',
    descripcion: 'Está bien. Todos tenemos días así. Mereces algo que te dé un abrazo cálido desde adentro.',
    color: '#6B8FAB',
    gradiente: 'linear-gradient(135deg, #6B8FAB, #90B0C8)',
    icono: '◎',
    plato_id: 6,
  },
  estresado: {
    titulo: 'Todo al tiempo, todo urgente',
    descripcion: 'Sientes que el mundo gira demasiado rápido. Necesitas parar, respirar y nutrirse con paciencia.',
    color: '#C43A2A',
    gradiente: 'linear-gradient(135deg, #C43A2A, #E06050)',
    icono: '◆',
    plato_id: 5,
  },
  triste: {
  titulo: 'Hoy el día pesó un poco',
  descripcion: 'Está bien. Todos tenemos días así. Mereces algo que te dé un abrazo cálido desde adentro.',
  color: '#6B8FAB',
  gradiente: 'linear-gradient(135deg, #6B8FAB, #90B0C8)',
  icono: '◎',
  plato_id: 10,   // ← cambia el 6 por 10
},
}

// ─── Módulo de Bienestar ─────────────────────────────────────────
// [AI-SWAP] Esta función puede reemplazarse por:
// const tips = await fetch('/api/ai/tips', { body: JSON.stringify({ mood, userHistory }) })
export const BIENESTAR = {
  feliz: {
    tips: [
      'Aprovecha esta energía para conectar con alguien que quieras.',
      'Escribe qué salió bien hoy — esto entrena el cerebro para reconocer lo bueno.',
      'Este es un buen momento para hacer algo creativo.',
    ],
    frase: 'La alegría compartida se multiplica. La alegría guardada también.',
    actividad: 'Sal a caminar 20 minutos en un parque. La naturaleza potencia el bienestar.',
  },
  tranquilo: {
    tips: [
      'Dedica 10 minutos a respirar profundo antes de dormir.',
      'Leer antes de dormir consolida este estado de calma.',
      'Aprovecha para planear algo que te ilusione esta semana.',
    ],
    frase: 'La paz no es la ausencia de ruido. Es saber dónde está tu centro.',
    actividad: 'Prueba 5 minutos de meditación guiada en Insight Timer (gratis).',
  },
  ansioso: {
    tips: [
      'Técnica 5-4-3-2-1: nombra 5 cosas que ves, 4 que tocas, 3 que escuchas.',
      'Reduce el café hoy — la cafeína amplifica la ansiedad.',
      'Escribe en papel lo que te preocupa. Sacarlo de la cabeza ayuda.',
    ],
    frase: 'No puedes controlar el viento, pero sí las velas.',
    actividad: 'Respiración cuadrada: inhala 4s, sostén 4s, exhala 4s, sostén 4s. Repite 4 veces.',
  },
  agotado: {
    tips: [
      'Permítete descansar sin culpa — el descanso es productivo.',
      'Hidratación: el cansancio a veces es deshidratación disfrazada.',
      'Evita pantallas 30 min antes de dormir.',
    ],
    frase: 'Recargarse no es rendirse. Es prepararse.',
    actividad: 'Yoga suave de 10 minutos en YouTube antes de dormir.',
  },
  triste: {
    tips: [
      'Está bien sentirse así. No te apresures a "ponerte bien".',
      'Habla con alguien de confianza, aunque sea por texto.',
      'Sal a caminar aunque sea 10 minutos — el movimiento cambia la química cerebral.',
    ],
    frase: 'Las emociones son como el clima: pasan. Tú eres el cielo.',
    actividad: 'Escucha música que te guste, aunque sea triste. Validar la emoción ayuda.',
  },
  estresado: {
    tips: [
      'Haz una lista de lo que REALMENTE es urgente hoy. Probablemente son 2 cosas.',
      'Toma pausas de 5 min cada hora. El cerebro no puede concentrarse más de 90 min.',
      'El estrés crónico es señal de que algo necesita cambiar, no solo aguantar.',
    ],
    frase: 'No tienes que hacer todo. Solo lo siguiente.',
    actividad: 'Box breathing: 4 segundos inhala, 4 sostén, 4 exhala, 4 sostén. Repite.',
  },
}

// ─── Lugares de ayuda emocional en Colombia ──────────────────────
export const LUGARES_AYUDA = [
  {
    nombre: 'Línea 106 — Salud Mental',
    descripcion: 'Línea gratuita 24/7 del Ministerio de Salud para crisis emocionales.',
    telefono: '106',
    tipo: 'Línea de crisis',
    gratuito: true,
    ciudad: 'Nacional',
    url: 'https://www.minsalud.gov.co',
  },
  {
    nombre: 'Aquí Estamos — Profamilia',
    descripcion: 'Atención psicológica para jóvenes, salud mental y orientación emocional.',
    telefono: '01 8000 522 020',
    tipo: 'Psicología',
    gratuito: true,
    ciudad: 'Nacional',
    url: 'https://profamilia.org.co',
  },
  {
    nombre: 'Centro de Escucha — Bogotá',
    descripcion: 'Red de centros de escucha comunitarios de la Secretaría de Salud de Bogotá.',
    telefono: '195',
    tipo: 'Apoyo comunitario',
    gratuito: true,
    ciudad: 'Bogotá',
    url: 'https://saludcapital.gov.co',
  },
  {
    nombre: 'Fundación Salud Mental Colombia',
    descripcion: 'Atención psiquiátrica y psicológica, programas de bienestar mental.',
    telefono: '(601) 744 7788',
    tipo: 'Clínica especializada',
    gratuito: false,
    ciudad: 'Bogotá',
    url: 'https://www.saludmentalcolombia.com',
  },
  {
    nombre: 'ICBF — Línea 141',
    descripcion: 'Atención a niños, jóvenes y familias en situación de vulnerabilidad.',
    telefono: '141',
    tipo: 'Familia y juventud',
    gratuito: true,
    ciudad: 'Nacional',
    url: 'https://www.icbf.gov.co',
  },
  {
    nombre: 'Yoga al Parque — Bogotá',
    descripcion: 'Clases gratuitas de yoga y mindfulness en parques de Bogotá.',
    tipo: 'Bienestar físico',
    gratuito: true,
    ciudad: 'Bogotá',
    url: 'https://idrd.gov.co',
  },
]

// ─── Algoritmo de diagnóstico ─────────────────────────────────────
// [AI-SWAP] Reemplazar esta función con:
// const { mood } = await fetch('/api/ai/diagnose', { body: JSON.stringify({ respuestas, userHistory }) })
export function calcularMood(respuestas) {
  const total = Object.values(respuestas).reduce((sum, r) => sum + (r.valor ?? 0), 0)
  const max = Object.keys(respuestas).length * 3
  const pct = total / max

  const pensamientosVal = respuestas.pensamientos?.valor
  const cuerpoVal = respuestas.cuerpo?.valor
  const socialVal = respuestas.social?.valor

  // Detección por patrones combinados
  if (pensamientosVal === 1 && cuerpoVal === 1 && pct < 0.6) return { mood: 'estresado', pct }
  if (socialVal === 0 && pct < 0.45) return { mood: 'triste', pct }

  if (pct >= 0.75) return { mood: 'feliz', pct }
  if (pct >= 0.55) return { mood: 'tranquilo', pct }
  if (pct >= 0.40) return { mood: 'ansioso', pct }
  if (pct >= 0.25) return { mood: 'agotado', pct }
  return { mood: 'triste', pct }
}

// ─── Preguntas del formulario ─────────────────────────────────────
export const PREGUNTAS = [
  {
    id: 'sueno',
    texto: '¿Cómo fue tu noche anoche?',
    subtexto: 'Cierra los ojos un momento y recuerda...',
    opciones: [
      { label: 'Dormí rico, descansé bien', valor: 3 },
      { label: 'Me desperté varias veces', valor: 1 },
      { label: 'Casi no dormí o dormí demasiado', valor: 0 },
      { label: 'Tuve sueños intensos o pesadillas', valor: 1 },
    ]
  },
  {
    id: 'apetito',
    texto: '¿Cuándo fue la última vez que comiste algo?',
    subtexto: 'Sin juicios, solo cuéntanos',
    opciones: [
      { label: 'Hace poco, tengo buena hambre', valor: 3 },
      { label: 'No he tenido ganas de comer', valor: 0 },
      { label: 'He estado comiendo mucho sin parar', valor: 1 },
      { label: 'Comí algo pequeño hace horas', valor: 2 },
    ]
  },
  {
    id: 'cuerpo',
    texto: '¿Cómo sientes tu cuerpo ahora mismo?',
    subtexto: 'Escanea desde los pies hasta la cabeza',
    opciones: [
      { label: 'Liviano y con energía', valor: 3 },
      { label: 'Tenso, cuello o espalda apretados', valor: 1 },
      { label: 'Pesado, como si cargara algo', valor: 0 },
      { label: 'Inquieto, no puedo estar quieto', valor: 1 },
    ]
  },
  {
    id: 'pensamientos',
    texto: '¿Qué tipo de pensamientos han rondado hoy?',
    subtexto: 'No hay respuesta correcta o incorrecta',
    opciones: [
      { label: 'Estoy en paz, no pienso mucho', valor: 3 },
      { label: 'Mi mente no para, muchas cosas a la vez', valor: 1 },
      { label: 'Pienso mucho en algo que me preocupa', valor: 0 },
      { label: 'Me cuesta concentrarme en algo', valor: 1 },
    ]
  },
  {
    id: 'social',
    texto: '¿Cómo te has sentido con la gente hoy?',
    subtexto: 'En casa, trabajo, redes o en la calle',
    opciones: [
      { label: 'Con ganas de hablar y conectar', valor: 3 },
      { label: 'Prefiero estar solo/a un rato', valor: 2 },
      { label: 'Me ha costado tolerar a los demás', valor: 1 },
      { label: 'Me siento solo/a aunque esté acompañado/a', valor: 0 },
    ]
  },
  {
    id: 'tiempo',
    texto: '¿Cómo se ha sentido el tiempo hoy?',
    subtexto: 'Los días tienen su propio ritmo',
    opciones: [
      { label: 'Voló, estaba ocupado/a y bien', valor: 3 },
      { label: 'Fue eterno, las horas no pasaban', valor: 0 },
      { label: 'Caótico, sin control del horario', valor: 1 },
      { label: 'Normal, ni muy lento ni muy rápido', valor: 2 },
    ]
  },
  {
    id: 'color',
    texto: 'Si hoy fuera un color, ¿cuál sería?',
    subtexto: 'La primera respuesta que te llegue',
    opciones: [
      { label: 'Amarillo o naranja — cálido, activo', valor: 3 },
      { label: 'Azul o gris — tranquilo o melancólico', valor: 1 },
      { label: 'Negro o café oscuro — pesado, apagado', valor: 0 },
      { label: 'Verde — en equilibrio, natural', valor: 2 },
    ]
  },
]
