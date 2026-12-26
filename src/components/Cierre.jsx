import { evento } from '../evento.js'
import './Cierre.css'

export default function Cierre() {
  return (
    <footer className="salida">
      <p className="grande">Gracias por ser parte</p>
      <p className="bajada">Esta noche existe por la gente que me acompañó hasta acá.</p>
      <p className="firma metal letra">{evento.nombre}</p>
    </footer>
  )
}
