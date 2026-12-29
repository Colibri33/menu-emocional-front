import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Render sirve archivos estáticos: sin un index.html en cada ruta, abrir
// /auth/callback o /historial directamente respondería "Not Found".
const RUTAS = [
  'formulario', 'diagnostico', 'tienda', 'carrito', 'confirmacion',
  'auth', 'auth/callback', 'auth/reset', 'perfil', 'historial', 'bienestar',
]

function paginasPorRuta() {
  let salida
  return {
    name: 'paginas-por-ruta',
    apply: 'build',
    configResolved(config) { salida = config.build.outDir },
    closeBundle() {
      for (const ruta of RUTAS) {
        mkdirSync(join(salida, ruta), { recursive: true })
        copyFileSync(join(salida, 'index.html'), join(salida, ruta, 'index.html'))
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), paginasPorRuta()],
  server: {
    proxy: { '/api': 'https://menu-emocional-back.onrender.com' }
  }
})
