import { useRef } from 'react'
import { useCercania } from '../utiles.js'
import './Seccion.css'

export default function Seccion({ color, calma = false, children }) {
  const ref = useRef(null)
  useCercania(ref)
  return (
    <section ref={ref} className={`seccion ${color}${calma ? ' calma' : ''}`}>
      {children}
    </section>
  )
}
