import { useEffect, useRef } from 'react'
import { evento } from '../evento.js'
import { quieto } from '../utiles.js'
import './Ingreso.css'

const FOTO = [1659, 2212]
const BOLA = [1318, 240]
const PASEO = 2800

const crearManchas = () => {
  const mancha = document.createElement('canvas')
  mancha.width = mancha.height = 96
  const m = mancha.getContext('2d')
  m.globalAlpha = 0.07
  for (let i = 0; i < 24; i++) {
    const b = 4 + i * 1.6
    m.beginPath()
    if (m.roundRect) m.roundRect(b, b, 96 - b * 2, 96 - b * 2, 18)
    else m.rect(b, b, 96 - b * 2, 96 - b * 2)
    m.fill()
  }
  const tintes = ['#e8eef8', '#f0c878'].map(color => {
    const t = document.createElement('canvas')
    t.width = t.height = 96
    const x = t.getContext('2d')
    x.drawImage(mancha, 0, 0)
    x.globalCompositeOperation = 'source-in'
    x.fillStyle = color
    x.fillRect(0, 0, 96, 96)
    return t
  })
  return { mancha, tintes }
}

const destellos = Array.from({ length: 120 }, (_, i) => ({
  angulo: i * 2.39996,
  lejos: 0.22 + 0.95 * Math.sqrt((i + 0.5) / 120),
  lado: 5 + ((i * 7) % 11) * 0.55,
  fuerza: 0.45 + ((i * 5) % 9) / 16
}))

export default function Ingreso({ abierta, alEntrar }) {
  const lienzoRef = useRef(null)
  const abiertaDesde = useRef(0)

  useEffect(() => {
    if (abierta) abiertaDesde.current = performance.now()
  }, [abierta])

  useEffect(() => {
    const lienzo = lienzoRef.current
    const c = lienzo.getContext('2d')
    const { mancha, tintes } = crearManchas()
    let ancho = 0
    let alto = 0
    let bola = [0, 0]
    let radio = 0
    let vuelta = 0
    let antes = 0
    let cuadro = 0

    const medir = () => {
      ancho = lienzo.clientWidth
      alto = lienzo.clientHeight
      lienzo.width = Math.ceil(ancho / 2)
      lienzo.height = Math.ceil(alto / 2)
      c.setTransform(0.5, 0, 0, 0.5, 0, 0)
      const caja = Math.min(ancho, alto * 0.92)
      const e = Math.max(caja / FOTO[0], alto / FOTO[1])
      bola = [
        (ancho - caja) / 2 + (caja - FOTO[0] * e) * 0.72 + BOLA[0] * e,
        (alto - FOTO[1] * e) * 0.05 + BOLA[1] * e
      ]
      radio = 144 * e
      const raiz = document.documentElement.style
      raiz.setProperty('--bola-x', `${bola[0]}px`)
      raiz.setProperty('--bola-y', `${bola[1]}px`)
    }

    const dibujar = dt => {
      const desde = abiertaDesde.current
      const t = desde ? Math.min(1, (performance.now() - desde) / PASEO) : 0
      const k = t * t * (3 - 2 * t)
      vuelta += dt * (0.09 + Math.sin(Math.PI * t) * 0.5)
      c.globalCompositeOperation = 'source-over'
      c.globalAlpha = 1
      c.clearRect(0, 0, ancho, alto)
      if (t === 1) return
      c.fillStyle = `rgba(14,13,15,${0.78 * (1 - k * k)})`
      c.fillRect(0, 0, ancho, alto)
      c.globalCompositeOperation = 'destination-out'
      const alcance = radio * 2.3 + Math.hypot(ancho, alto) * 1.5 * k
      const halo = c.createRadialGradient(...bola, 0, ...bola, alcance)
      halo.addColorStop(0, 'rgba(0,0,0,0.95)')
      halo.addColorStop(0.36, `rgba(0,0,0,${0.75 + 0.2 * k})`)
      halo.addColorStop(1, 'rgba(0,0,0,0)')
      c.fillStyle = halo
      c.fillRect(0, 0, ancho, alto)
      destellos.forEach((d, i) => {
        const a = d.angulo + vuelta
        const x = bola[0] + Math.cos(a) * d.lejos * alto * 0.85
        const y = bola[1] + Math.sin(a) * d.lejos * alto * 0.85
        const l = d.lado * (1 + d.lejos) * Math.min(1.5, Math.max(1, ancho / 700))
        if (x < -l || x > ancho + l || y < -l || y > alto + l) return
        const caja = [-l * (0.8 + d.lejos * 0.6), -l * 0.75, l * (1.6 + d.lejos * 1.2), l * 1.5]
        c.save()
        c.translate(x, y)
        c.rotate(a)
        c.globalAlpha = d.fuerza
        c.drawImage(mancha, ...caja)
        c.globalCompositeOperation = 'source-over'
        c.globalAlpha = d.fuerza * 0.2 * (1 - k)
        c.drawImage(tintes[i % 2], ...caja)
        c.restore()
      })
    }

    const paso = ahora => {
      dibujar(Math.min(0.05, (ahora - antes) / 1000))
      antes = ahora
      if (!quieto) cuadro = requestAnimationFrame(paso)
    }

    const tamano = new ResizeObserver(() => {
      medir()
      dibujar(0)
    })
    tamano.observe(lienzo)
    medir()
    cuadro = requestAnimationFrame(paso)
    return () => {
      tamano.disconnect()
      cancelAnimationFrame(cuadro)
    }
  }, [])

  return (
    <div className={`puerta${abierta ? ' abierta' : ''}`}>
      <canvas ref={lienzoRef} aria-hidden="true" />
      <div className="acceso">
        <p className="xv grande metal">XV</p>
        <p className="nombre letra">{evento.nombre}</p>
        <button className="boton" disabled={abierta} onClick={() => alEntrar(true)}>Entrar a la pista</button>
        <button className="callado" disabled={abierta} onClick={() => alEntrar(false)}>Entrar sin música</button>
      </div>
    </div>
  )
}
