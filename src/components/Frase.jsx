import { useCallback, useRef } from 'react'
import { evento } from '../evento.js'
import { useDibujo } from '../utiles.js'
import Seccion from './Seccion.jsx'
import './Frase.css'

const trazar = (ahora, k) => {
  let d = ''
  for (let i = 0; i <= 70; i++) {
    const u = i / 70
    const alto = Math.sin(Math.PI * u) * 20
    const y = 23 + alto * Math.sin(u * (26 + k * 9) - ahora / (700 + k * 260)) * Math.sin(u * 7 + ahora / 1900 + k)
    d += `${i ? 'L' : 'M'}${(u * 820).toFixed(1)} ${y.toFixed(1)}`
  }
  return d
}

export default function Frase() {
  const ref = useRef(null)
  const dibujar = useCallback(ahora => {
    ;[...ref.current.children].forEach((linea, k) => linea.setAttribute('d', trazar(ahora, k)))
  }, [])
  useDibujo(ref, dibujar)

  return (
    <Seccion color="oro" calma>
      <p className="frase grande">{evento.frase}</p>
      <svg className="onda" ref={ref} viewBox="0 0 820 46" preserveAspectRatio="none" aria-hidden="true">
        <path />
        <path stroke="#c6c9cf" />
      </svg>
    </Seccion>
  )
}
