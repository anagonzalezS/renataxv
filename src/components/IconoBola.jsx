import { useCallback, useRef } from 'react'
import { useDibujo } from '../utiles.js'
import './Iconos.css'

const niveles = [0.1, 0.24, 0.42, 0.66, 1]
const filas = 11
const piezas = Array.from({ length: filas }, (_, f) => {
  const arriba = -Math.PI / 2 + (Math.PI * f) / filas
  const abajo = arriba + Math.PI / filas
  const cuantas = Math.max(5, Math.round(24 * Math.cos((arriba + abajo) / 2)))
  return Array.from({ length: cuantas }, (_, k) => ({
    arriba,
    abajo,
    de: (k / cuantas) * Math.PI * 2,
    a: ((k + 1) / cuantas) * Math.PI * 2,
    azar: ((f * 7 + k * 13) % 17) / 17
  }))
}).flat()

const punto = (l, o) => `${(40 + Math.cos(l) * Math.sin(o) * 29.2).toFixed(1)} ${(42 + Math.sin(l) * 29.2).toFixed(1)}`

const trazar = ahora => {
  const giro = ahora / 5200
  const junta = 0.028
  const trazos = niveles.map(() => '')
  for (const p of piezas) {
    const medio = (p.de + p.a) / 2 + giro
    if (Math.cos(medio) < 0.02) continue
    const de = p.de + giro + junta
    const a = p.a + giro - junta
    const luz = Math.cos((p.arriba + p.abajo) / 2 + 0.55) * Math.cos(medio + 0.6)
    const destello = Math.max(0, Math.sin(p.azar * 40 + ahora / 520)) ** 5
    const brillo = Math.max(0, luz) ** 3 * 0.8 + destello * 0.5 + p.azar * 0.28
    const nivel = [0.16, 0.36, 0.62, 0.92].filter(corte => brillo > corte).length
    trazos[nivel] += `M${punto(p.arriba + junta, de)}L${punto(p.arriba + junta, a)}L${punto(p.abajo - junta, a)}L${punto(p.abajo - junta, de)}Z`
  }
  return trazos
}

export default function IconoBola() {
  const ref = useRef(null)
  const grupo = useRef(null)
  const dibujar = useCallback(ahora => {
    const trazos = trazar(ahora)
    ;[...grupo.current.children].forEach((pieza, n) => pieza.setAttribute('d', trazos[n]))
  }, [])
  useDibujo(ref, dibujar)

  return (
    <svg className="icono bola" ref={ref} viewBox="0 0 80 80" aria-hidden="true">
      <path d="M40 -14V9M36.5 9H43.5V12.5H36.5Z" />
      <circle cx="40" cy="42" r="30" />
      <g className="espejitos" ref={grupo}>
        {niveles.map(n => <path key={n} opacity={n} />)}
      </g>
    </svg>
  )
}
