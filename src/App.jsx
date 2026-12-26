import { useCallback, useEffect, useState } from 'react'
import Ingreso from './components/Ingreso.jsx'
import Portada from './components/Portada.jsx'
import Franja from './components/Franja.jsx'
import CuentaRegresiva from './components/CuentaRegresiva.jsx'
import Galeria from './components/Galeria.jsx'
import Frase from './components/Frase.jsx'
import LaNoche from './components/LaNoche.jsx'
import DressCode from './components/DressCode.jsx'
import Regalo from './components/Regalo.jsx'
import Confirmacion from './components/Confirmacion.jsx'
import Cierre from './components/Cierre.jsx'
import BotonMusica from './components/BotonMusica.jsx'
import { sonar } from './musica.js'
import { quieto } from './utiles.js'

export default function App() {
  const [abierta, setAbierta] = useState(false)
  const [adentro, setAdentro] = useState(false)
  const [musica, setMusica] = useState(false)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('afuera', !adentro)
  }, [adentro])

  const entrar = useCallback(conMusica => {
    if (conMusica) sonar(true)
    setMusica(conMusica)
    setAbierta(true)
    setTimeout(() => setAdentro(true), quieto ? 50 : 3000)
  }, [])

  return (
    <>
      {!adentro && <Ingreso abierta={abierta} alEntrar={entrar} />}
      <main inert={!abierta}>
        <Portada />
        <Franja de="plata" a="plata" />
        <CuentaRegresiva />
        <Franja de="plata" a="plata" />
        <Galeria />
        <Franja de="plata" a="oro" />
        <Frase />
        <Franja de="oro" a="plata" />
        <LaNoche />
        <Franja de="plata" a="oro" />
        <DressCode />
        <Franja de="oro" a="plata" />
        <Regalo />
        <Franja de="plata" a="oro" />
        <Confirmacion />
        <Franja de="oro" a="plata" />
        <Cierre />
        <BotonMusica activa={musica} setActiva={setMusica} />
      </main>
    </>
  )
}
