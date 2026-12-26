import { useRef } from 'react'
import { evento } from '../evento.js'
import { archivo, useCercania } from '../utiles.js'
import './Portada.css'

export default function Portada() {
  const ref = useRef(null)
  useCercania(ref)
  return (
    <section className="pista" ref={ref}>
      <img src={archivo('fotos/portada.webp')} alt={`Retrato de ${evento.nombre} con vestido plateado, junto a una bola de espejos`} />
      <div className="ambiente" aria-hidden="true">
        <i className="giro" />
        <i className="bruma" />
        <i className="foco p" />
        <i className="foco o" />
      </div>
      <p className="quince grande">Mis quince</p>
      <h1 className="metal letra">{evento.nombre}</h1>
      <p className="fecha">{evento.fecha}</p>
    </section>
  )
}
