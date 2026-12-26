import { archivo } from './utiles.js'

const COMPAS = 240 / 124
const descarga = fetch(archivo('tema.mp3')).then(r => r.arrayBuffer()).catch(() => null)

let audio
let filtro
let salida
let pieza
let sonando = false

const arrancar = async desdeAfuera => {
  const datos = await descarga
  if (!datos || pieza) return
  pieza = audio.createBufferSource()
  pieza.buffer = await new Promise((listo, error) => audio.decodeAudioData(datos, listo, error))
  pieza.loop = true
  pieza.loopStart = COMPAS / 2
  pieza.loopEnd = COMPAS * 32.5
  pieza.connect(filtro)
  if (desdeAfuera) {
    const t = audio.currentTime
    filtro.frequency.setValueAtTime(260, t)
    filtro.frequency.setValueAtTime(260, t + 0.5)
    filtro.frequency.exponentialRampToValueAtTime(19000, t + 2.2)
  }
  pieza.start(0, COMPAS * 8)
}

export const sonar = (desdeAfuera = false) => {
  if (!audio) {
    if (navigator.audioSession) navigator.audioSession.type = 'playback'
    audio = new (window.AudioContext || window.webkitAudioContext)()
    filtro = audio.createBiquadFilter()
    filtro.frequency.value = 19000
    salida = audio.createGain()
    filtro.connect(salida).connect(audio.destination)
    arrancar(desdeAfuera).catch(() => {})
  }
  audio.resume()
  salida.gain.cancelScheduledValues(audio.currentTime)
  salida.gain.setTargetAtTime(0.8, audio.currentTime, 0.05)
  sonando = true
}

export const callar = () => {
  if (!audio) return
  salida.gain.setTargetAtTime(0, audio.currentTime, 0.05)
  sonando = false
  setTimeout(() => {
    if (!sonando) audio.suspend()
  }, 300)
}
