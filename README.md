# Doña María

¿Qué se come cuando uno está triste? Doña María convierte un cuestionario corto en un estado de ánimo y recomienda un plato colombiano para acompañarlo.

[Ver demo](https://menu-emocional-front.onrender.com)

## Cómo funciona

1. La persona responde el diagnóstico (`src/pages/Diagnostico.jsx`).
2. `calcularMood` (`src/lib/data.js`) convierte las respuestas en un puntaje y el puntaje en un estado de ánimo.
3. `useDiagnosis` (`src/hooks/useDiagnosis.js`) busca el plato y, si hay una sesión iniciada, guarda el resultado en Supabase.

También incluye tienda con carrito, historial de diagnósticos y un módulo de bienestar.

## Tecnologías

React 18, Vite, React Router, Framer Motion, Three.js y Supabase.

## Ejecutarlo

```bash
npm install
cp .env.example .env   # agrega los datos de tu proyecto de Supabase
npm run dev
```
