import { useEffect, useRef, useState } from 'react'
import { archivo, useCercania } from '../utiles.js'
import './Franja.css'

const espejitos = new Image()
espejitos.src = archivo('fotos/espejos.webp')
const cargados = new Promise(listo => {
  if (espejitos.complete && espejitos.naturalWidth) listo()
  else espejitos.addEventListener('load', listo, { once: true })
})

export default function Franja({ de, a }) {
  const ref = useRef(null)
  const lienzoRef = useRef(null)
  const [brillos, setBrillos] = useState([])
  useCercania(ref)

  useEffect(() => {
    let viva = true
    const pintar = () => {
      const lienzo = lienzoRef.current
      const ancho = ref.current.clientWidth
      const d = Math.min(3, devicePixelRatio || 1)
      if (!ancho || lienzo.width === Math.round(ancho * d)) return
      const columnas = Math.round(ancho / 8)
      const lado = ancho / columnas
      lienzo.width = Math.round(ancho * d)
      lienzo.height = 16 * d
      const p = lienzo.getContext('2d')
      p.imageSmoothingQuality = 'high'
      for (let i = 0; i < columnas * 2; i++) {
        const columna = i % columnas
        const fila = Math.floor(i / columnas)
        const oro = (Math.random() < (columna + 0.5) / columnas ? a : de) === 'oro'
        const cual = Math.floor(Math.random() * 240)
        const x = Math.round(columna * lado * d)
        const y = Math.round(fila * 8 * d)
        p.drawImage(
          espejitos,
          (cual % 24) * 44,
          (Math.floor(cual / 24) + (oro ? 10 : 0)) * 44,
          44,
          44,
          x,
          y,
          Math.round((columna + 1) * lado * d) - x,
          Math.round((fila + 1) * 8 * d) - y
        )
      }
      setBrillos(Array.from({ length: 7 }, () => ({
        left: Math.floor((0.2 + Math.random() * 0.6) * columnas) * lado + 0.5,
        top: Math.floor(Math.random() * 2) * 8 + 0.5,
        width: lado - 1,
        height: 7,
        animationDelay: `-${(Math.random() * 4.5).toFixed(2)}s`
      })))
    }
    const tamano = new ResizeObserver(pintar)
    cargados.then(() => {
      if (viva) tamano.observe(ref.current)
    })
    return () => {
      viva = false
      tamano.disconnect()
    }
  }, [de, a])

  return (
    <div className="espejos" ref={ref} aria-hidden="true">
      <canvas ref={lienzoRef} />
      {brillos.map((estilo, i) => <i key={i} style={estilo} />)}
    </div>
  )
}
