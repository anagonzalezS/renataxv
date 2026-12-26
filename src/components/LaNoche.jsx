import { evento } from '../evento.js'
import Seccion from './Seccion.jsx'
import IconoBola from './IconoBola.jsx'
import { IconoAlmanaque, IconoReloj, IconoSalon } from './Iconos.jsx'
import './LaNoche.css'

const direccion = encodeURIComponent(`${evento.lugar}, ${evento.direccion}`)
const mapa = evento.mapa || `https://www.google.com/maps/search/?api=1&query=${direccion}`

const utc = fecha => new Date(fecha).toISOString().replace(/[-:]|\.\d+/g, '')
const agenda = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
  + `&text=${encodeURIComponent(`Los XV de ${evento.nombre}`)}`
  + `&dates=${utc(evento.inicio)}/${utc(evento.fin)}`
  + `&location=${direccion}`

export default function LaNoche() {
  return (
    <Seccion color="plata">
      <IconoBola />
      <h2>La noche</h2>
      <div className="datos">
        <div>
          <IconoAlmanaque />
          <p className="grande">{evento.fechaCorta}</p>
        </div>
        <div>
          <IconoReloj />
          <p className="grande">{evento.horario}</p>
        </div>
        <div>
          <IconoSalon />
          <p className="grande">{evento.lugar}</p>
          <p>{evento.direccion}</p>
        </div>
      </div>
      <div className="par">
        <a className="boton" href={mapa} target="_blank" rel="noopener noreferrer">Cómo llegar</a>
        <a className="boton linea" href={agenda} target="_blank" rel="noopener noreferrer">Agendar</a>
      </div>
      <ol className="noche">
        {evento.noche.map(({ hora, momento }) => (
          <li key={hora}>
            <span className="grande">{hora}</span>
            <span>{momento}</span>
          </li>
        ))}
      </ol>
    </Seccion>
  )
}
