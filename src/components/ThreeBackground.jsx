import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const MOOD_CONFIGS = {
  default:   { c1: 0xC4632A, c2: 0x7A9E7A, speed: 0.0007 },
  ansioso:   { c1: 0xE07A45, c2: 0xD4A853, speed: 0.002 },
  triste:    { c1: 0x4A6B8A, c2: 0x7A9E9E, speed: 0.0003 },
  agotado:   { c1: 0x6B5B4A, c2: 0x8A7968, speed: 0.0003 },
  tranquilo: { c1: 0x7A9E7A, c2: 0x2D4A2D, speed: 0.0005 },
  feliz:     { c1: 0xD4A853, c2: 0xC4632A, speed: 0.001 },
  estresado: { c1: 0xC43A2A, c2: 0xE07A45, speed: 0.0025 },
}

export default function ThreeBackground({ mood = 'default' }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const cfg = MOOD_CONFIGS[mood] || MOOD_CONFIGS.default
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000)
    camera.position.z = 30

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    // Particles
    const count = 200
    const geo = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const c1 = new THREE.Color(cfg.c1)
    const c2 = new THREE.Color(cfg.c2)

    for (let i = 0; i < count; i++) {
      pos[i*3]   = (Math.random() - 0.5) * 90
      pos[i*3+1] = (Math.random() - 0.5) * 90
      pos[i*3+2] = (Math.random() - 0.5) * 40
      const t = Math.random()
      const c = c1.clone().lerp(c2, t)
      col[i*3] = c.r; col[i*3+1] = c.g; col[i*3+2] = c.b
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3))

    const mat = new THREE.PointsMaterial({ size: 0.5, vertexColors: true, transparent: true, opacity: 0.6 })
    const particles = new THREE.Points(geo, mat)
    scene.add(particles)

    // Orbs
    const orbs = Array.from({ length: 4 }, (_, i) => {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(Math.random() * 3 + 1.5, 16, 16),
        new THREE.MeshBasicMaterial({ color: i % 2 ? cfg.c1 : cfg.c2, transparent: true, opacity: 0.06, wireframe: true })
      )
      mesh.position.set((Math.random()-0.5)*50, (Math.random()-0.5)*50, (Math.random()-0.5)*20)
      mesh.userData.offset = Math.random() * Math.PI * 2
      mesh.userData.spd = Math.random() * 0.008 + 0.003
      scene.add(mesh)
      return mesh
    })

    let t = 0, animId
    const animate = () => {
      animId = requestAnimationFrame(animate)
      t += cfg.speed
      particles.rotation.y = t * 0.3
      particles.rotation.x = t * 0.12
      orbs.forEach(o => {
        o.rotation.x += o.userData.spd
        o.rotation.y += o.userData.spd * 0.7
        o.position.y += Math.sin(t * 2 + o.userData.offset) * 0.015
      })
      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      if (!mount) return
      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
      renderer.dispose()
    }
  }, [mood])

  return (
    <div ref={mountRef} style={{
      position: 'fixed', inset: 0,
      zIndex: 0, pointerEvents: 'none'
    }} />
  )
}
