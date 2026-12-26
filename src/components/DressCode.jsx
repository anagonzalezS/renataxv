import Seccion from './Seccion.jsx'
import { IconoVestir } from './Iconos.jsx'
import './DressCode.css'

export default function DressCode() {
  return (
    <Seccion color="oro" calma>
      <IconoVestir />
      <h2>Dress code</h2>
      <p className="sub">Elegante</p>
      <p className="bajada">Si tenés algo plateado o dorado, es la noche para usarlo.</p>
    </Seccion>
  )
}
