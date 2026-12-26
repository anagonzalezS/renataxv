import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { evento } from '../evento.js'
import Seccion from './Seccion.jsx'
import { IconoEntrada } from './Iconos.jsx'
import './Confirmacion.css'

const vacio = {
  quien: '',
  viene: 'si',
  dieta: '',
  con: 'no',
  acompanante: '',
  dietaCon: '',
  tema: '',
  nota: ''
}

const armarEnlace = datos => {
  const viene = datos.viene === 'si'
  const acompanado = viene && datos.con === 'si'
  const partes = [
    ['Restricción alimentaria', viene && datos.dieta.trim()],
    ['Voy con', acompanado && (datos.acompanante.trim() || 'un acompañante')],
    ['Restricción de mi acompañante', acompanado && datos.dietaCon.trim()],
    ['Mi tema', datos.tema.trim()],
    ['Mensaje', datos.nota.trim()]
  ].filter(([, valor]) => valor).map(([titulo, valor]) => `${titulo}: ${valor}`)
  const saludo = `Hola ${evento.nombre}, soy ${datos.quien.trim()}. ${viene ? 'Voy a tus quince.' : 'Esta vez no puedo ir.'}`
  return `https://wa.me/${evento.whatsapp}?text=${encodeURIComponent([saludo, ...partes].join('\n'))}`
}

function Pulsera({ nombre }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const texto = ref.current
    texto.removeAttribute('textLength')
    if (texto.getComputedTextLength() > 330) {
      texto.setAttribute('textLength', 330)
      texto.setAttribute('lengthAdjust', 'spacingAndGlyphs')
    }
  }, [nombre])

  return (
    <svg className="pulsera" viewBox="0 0 520 100" aria-hidden="true">
      <defs>
        <linearGradient id="reflejo">
          <stop stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="chapa">
          <rect x="70" y="20" width="380" height="60" rx="30" />
        </clipPath>
      </defs>
      <path d="M0 50H70M450 50H520" fill="none" stroke="#b4b8bf" strokeWidth="5" strokeDasharray="9 3" />
      <rect className="tela" x="70" y="20" width="380" height="60" rx="30" />
      <g clipPath="url(#chapa)">
        <rect className="reflejo" x="0" y="20" width="110" height="60" />
      </g>
      <text ref={ref} x="260" y="61" textAnchor="middle">{nombre}</text>
    </svg>
  )
}

export default function Confirmacion() {
  const [datos, setDatos] = useState(vacio)
  const [enviado, setEnviado] = useState(false)
  const listo = useRef(null)
  const viene = datos.viene === 'si'
  const acompanado = viene && datos.con === 'si'

  useEffect(() => {
    if (enviado) listo.current.focus({ preventScroll: true })
  }, [enviado])

  const campo = nombre => ({
    id: nombre,
    name: nombre,
    value: datos[nombre],
    onChange: e => setDatos(d => ({ ...d, [nombre]: e.target.value }))
  })

  const confirmar = e => {
    e.preventDefault()
    if (datos.quien.trim()) setEnviado(true)
  }

  return (
    <Seccion color="oro">
      <IconoEntrada />
      <h2>¿Venís?</h2>
      <p className="bajada">Me encantaría que estés esa noche.</p>

      {!enviado && (
        <form className="formulario" onSubmit={confirmar}>
          <label htmlFor="quien">
            Nombre y apellido
            <input {...campo('quien')} autoComplete="name" maxLength={40} pattern=".*\S.*" required />
          </label>
          <label htmlFor="viene">
            Tu respuesta
            <select {...campo('viene')}>
              <option value="si">Sí, ahí voy a estar</option>
              <option value="no">Esta vez no puedo</option>
            </select>
          </label>
          {viene && (
            <>
              <label htmlFor="dieta">
                ¿Tenés alguna restricción alimentaria?
                <input {...campo('dieta')} maxLength={100} placeholder="Celiaquía, vegetariana, alergias" />
              </label>
              <label htmlFor="con">
                ¿Venís con alguien?
                <select {...campo('con')}>
                  <option value="no">Voy por mi cuenta</option>
                  <option value="si">Sí, voy con alguien</option>
                </select>
              </label>
            </>
          )}
          {acompanado && (
            <>
              <label htmlFor="acompanante">
                ¿Quién te acompaña?
                <input {...campo('acompanante')} maxLength={60} placeholder="Nombre y apellido" />
              </label>
              <label htmlFor="dietaCon">
                ¿Tiene alguna restricción alimentaria?
                <input {...campo('dietaCon')} maxLength={100} placeholder="Celiaquía, vegetariana, alergias" />
              </label>
            </>
          )}
          <label htmlFor="tema">
            Un tema que no puede faltar
            <input {...campo('tema')} maxLength={80} placeholder="Artista y canción" />
          </label>
          <label htmlFor="nota">
            Dejame un mensaje
            <textarea {...campo('nota')} rows={3} maxLength={300} />
          </label>
          <button className="boton">Confirmar</button>
        </form>
      )}

      {enviado && (
        <div className="lista-ok" ref={listo} tabIndex={-1}>
          {viene && <Pulsera nombre={datos.quien.trim()} />}
          <p className="grande">{viene ? 'Tu nombre está en la lista' : 'Te voy a extrañar'}</p>
          <p className="bajada">Falta un paso: mandá la respuesta por WhatsApp para que me llegue.</p>
          <div className="fila">
            <a className="boton" href={armarEnlace(datos)} target="_blank" rel="noopener noreferrer">Enviar por WhatsApp</a>
            <button className="boton linea" onClick={() => setEnviado(false)}>Corregir datos</button>
          </div>
        </div>
      )}
    </Seccion>
  )
}
