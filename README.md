# Doña María

¿Qué se come cuando uno está triste? Doña María convierte un cuestionario corto en un estado de ánimo y recomienda un plato colombiano para acompañarlo.

[Ver demo](https://menu-emocional-front.onrender.com)

![Pantalla de inicio de Doña María, con la pregunta ¿Cómo te sientes hoy?](docs/vista.jpg)

## Cómo funciona

1. La persona responde siete preguntas (`src/pages/Formulario.jsx`).
2. `calcularMood` (`src/lib/data.js`) convierte las respuestas en un puntaje y el puntaje en un estado de ánimo.
3. `useDiagnosis` (`src/hooks/useDiagnosis.js`) busca el plato y, si hay una sesión iniciada, guarda el resultado en Supabase.
4. `src/pages/Diagnostico.jsx` muestra el resultado y el plato recomendado.

También incluye tienda con carrito, historial de diagnósticos y un módulo de bienestar. Se puede usar sin cuenta; la cuenta solo hace falta para guardar el historial.

## Tecnologías

React 18, Vite, React Router, Framer Motion, Three.js y Supabase.

## Ejecutarlo

```bash
npm install
cp .env.example .env   # agrega los datos de tu proyecto de Supabase
npm run dev
```

La versión con lógica en el servidor está en [menu-emocional-back](https://github.com/Colibri33/menu-emocional-back).
