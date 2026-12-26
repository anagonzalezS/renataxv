import { useEffect } from 'react'
import { callar, sonar } from '../musica.js'
import './BotonMusica.css'

export default function BotonMusica({ activa, setActiva }) {
  useEffect(() => {
    if (!activa) return
    const alCambiar = () => (document.hidden ? callar() : sonar())
    document.addEventListener('visibilitychange', alCambiar)
    return () => document.removeEventListener('visibilitychange', alCambiar)
  }, [activa])

  const alternar = () => {
    if (activa) callar()
    else sonar()
    setActiva(!activa)
  }

  return (
    <button className="sonido" aria-pressed={activa} aria-label="Música" onClick={alternar}>
      <i /><i /><i /><i />
    </button>
  )
}
