import { useEffect, useRef, useState } from 'react'
import { evento } from '../evento.js'
import Seccion from './Seccion.jsx'
import { IconoCopiar, IconoRegalo } from './Iconos.jsx'
import './Regalo.css'

const datos = [
  { clave: 'cbu', titulo: 'CBU', copiar: 'Copiar el CBU' },
  { clave: 'alias', titulo: 'Alias', copiar: 'Copiar el alias' },
  { clave: 'titular', titulo: 'A nombre de' }
]

export default function Regalo() {
  const [copiado, setCopiado] = useState('')
  const [aviso, setAviso] = useState('')
  const espera = useRef(0)

  useEffect(() => () => clearTimeout(espera.current), [])

  const copiar = async (clave, boton) => {
    const texto = clave === 'cbu' ? evento.cbu.replace(/\s/g, '') : evento[clave]
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(clave)
      setAviso('Copiado')
    } catch {
      window.getSelection().selectAllChildren(boton.previousElementSibling)
      setAviso('Mantené apretado el dato para copiarlo')
    }
    clearTimeout(espera.current)
    espera.current = setTimeout(() => {
      setCopiado('')
      setAviso('')
    }, 2500)
  }

  return (
    <Seccion color="plata" calma>
      <IconoRegalo />
      <h2>Regalo</h2>
      <p className="bajada">Tu presencia es lo que más quiero. Si además querés hacerme un regalo, te dejo los datos.</p>
      <dl className="cuenta">
        {datos.map(d => (
          <div key={d.clave}>
            <dt>{d.titulo}</dt>
            <dd className={d.clave}>{evento[d.clave]}</dd>
            {d.copiar && (
              <button aria-label={d.copiar} onClick={e => copiar(d.clave, e.currentTarget)}>
                <IconoCopiar listo={copiado === d.clave} />
              </button>
            )}
          </div>
        ))}
      </dl>
      <p className="aviso" role="status">{aviso}</p>
    </Seccion>
  )
}
