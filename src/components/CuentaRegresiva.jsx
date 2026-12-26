import { useEffect, useState } from 'react'
import { evento } from '../evento.js'
import Seccion from './Seccion.jsx'
import './CuentaRegresiva.css'

const inicio = new Date(evento.inicio).getTime()

const calcular = () => {
  const s = Math.max(0, Math.floor((inicio - Date.now()) / 1000))
  const dos = n => String(n).padStart(2, '0')
  return [
    ['días', Math.floor(s / 86400)],
    ['horas', dos(Math.floor(s / 3600) % 24)],
    ['minutos', dos(Math.floor(s / 60) % 60)],
    ['segundos', dos(s % 60)]
  ]
}

export default function CuentaRegresiva() {
  const [tiempo, setTiempo] = useState(calcular)

  useEffect(() => {
    const reloj = setInterval(() => setTiempo(calcular()), 1000)
    return () => clearInterval(reloj)
  }, [])

  return (
    <Seccion color="plata" calma>
      <h2>Faltan</h2>
      <div className="reloj" role="timer">
        {tiempo.map(([unidad, valor]) => (
          <div key={unidad}>
            <b>{valor}</b>
            <span>{unidad}</span>
          </div>
        ))}
      </div>
    </Seccion>
  )
}
