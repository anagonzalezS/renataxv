import { useEffect } from 'react'

export const archivo = ruta => import.meta.env.BASE_URL + ruta

export const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches

export const useCercania = ref => {
  useEffect(() => {
    const vista = new IntersectionObserver(
      ([e]) => e.target.classList.toggle('lejos', !e.isIntersecting),
      { rootMargin: '80px' }
    )
    vista.observe(ref.current)
    return () => vista.disconnect()
  }, [ref])
}

export const useDibujo = (ref, dibujar) => {
  useEffect(() => {
    let cuadro = 0
    let pintado = 0
    const paso = ahora => {
      if (ahora - pintado > 32) {
        pintado = ahora
        dibujar(ahora)
      }
      cuadro = requestAnimationFrame(paso)
    }
    dibujar(0)
    if (quieto) return
    const vista = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(cuadro)
      if (e.isIntersecting) cuadro = requestAnimationFrame(paso)
    })
    vista.observe(ref.current)
    return () => {
      vista.disconnect()
      cancelAnimationFrame(cuadro)
    }
  }, [ref, dibujar])
}
