import { useEffect, useRef, useState } from 'react'
import { evento } from '../evento.js'
import { archivo, quieto } from '../utiles.js'
import './Galeria.css'

const { fotos } = evento
const total = fotos.length
const vueltas = [...fotos, ...fotos, ...fotos]

export default function Galeria() {
  const tiraRef = useRef(null)
  const control = useRef(null)
  const [actual, setActual] = useState(0)

  useEffect(() => {
    const tira = tiraRef.current
    const cuadros = [...tira.children]
    let ultima = 0
    let desde = Date.now()
    let tocado = 0
    let visible = false
    let quietud

    const ancho = () => cuadros[0].offsetWidth
    const posicion = () => (tira.scrollLeft + tira.clientWidth / 2) / ancho() - 0.5
    const irA = (i, suave = true) => tira.scrollTo({
      left: (i + 0.5) * ancho() - tira.clientWidth / 2,
      behavior: suave && !quieto ? 'smooth' : 'instant'
    })
    const tocar = () => {
      tocado = Date.now()
    }

    const acomodar = () => {
      const p = posicion()
      cuadros.forEach((cuadro, i) => {
        const d = Math.max(-1.6, Math.min(1.6, i - p))
        const lejos = Math.abs(d)
        const foto = cuadro.firstElementChild
        foto.style.transform = `translateX(${-d * 11}%) rotateY(${-d * 24}deg) scale(${1 - lejos * 0.15})`
        foto.style.opacity = 1 - Math.min(1, lejos) * 0.58
        cuadro.style.visibility = Math.abs(i - p) > 2.2 ? 'hidden' : ''
        cuadro.style.zIndex = lejos < 0.5 ? 2 : 1
      })
      const nueva = (Math.round(p) + total) % total
      if (nueva !== ultima) {
        ultima = nueva
        desde = Date.now()
        setActual(nueva)
      }
    }

    const alMover = () => {
      acomodar()
      clearTimeout(quietud)
      quietud = setTimeout(() => {
        const i = Math.round(posicion())
        if (i < total) irA(i + total, false)
        else if (i >= total * 2) irA(i - total, false)
      }, 160)
    }

    control.current = {
      ver: i => {
        tocar()
        irA(total + i)
      },
      pasar: n => {
        tocar()
        irA(Math.round(posicion()) + n)
      }
    }

    const toques = ['pointerdown', 'touchmove', 'wheel', 'focusin']
    toques.forEach(t => tira.addEventListener(t, tocar, { passive: true }))
    tira.addEventListener('scroll', alMover, { passive: true })

    const vista = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) desde = Date.now()
      visible = e.isIntersecting
    }, { threshold: 0.5 })
    vista.observe(tira)

    const tamano = new ResizeObserver(() => {
      irA(total + ultima, false)
      acomodar()
    })
    tamano.observe(tira)

    const reloj = quieto ? 0 : setInterval(() => {
      const ahora = Date.now()
      if (visible && ahora - desde > 4200 && ahora - tocado > 7000) irA(Math.round(posicion()) + 1)
    }, 250)

    return () => {
      toques.forEach(t => tira.removeEventListener(t, tocar))
      tira.removeEventListener('scroll', alMover)
      vista.disconnect()
      tamano.disconnect()
      clearInterval(reloj)
      clearTimeout(quietud)
    }
  }, [])

  const alTeclear = e => {
    const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
    if (!n) return
    e.preventDefault()
    control.current.pasar(n)
  }

  return (
    <section className="fotos" aria-label="Fotos" aria-roledescription="carrusel">
      <div className="tira" ref={tiraRef} tabIndex={0} onKeyDown={alTeclear}>
        {vueltas.map((foto, i) => {
          const copia = i < total || i >= total * 2
          return (
            <figure key={i} aria-hidden={copia || undefined}>
              <img src={archivo(`fotos/${foto.archivo}`)} alt={copia ? '' : foto.texto} decoding="async" />
            </figure>
          )
        })}
      </div>
      <div className="marcas">
        {fotos.map((foto, i) => (
          <button
            key={foto.archivo}
            aria-label={`Ver foto ${i + 1}`}
            aria-current={i === actual}
            onClick={() => control.current.ver(i)}
          />
        ))}
      </div>
    </section>
  )
}
