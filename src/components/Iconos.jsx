import { evento } from '../evento.js'
import './Iconos.css'

const parte = (fecha, opciones) => new Intl.DateTimeFormat('es-AR', {
  timeZone: 'America/Argentina/Buenos_Aires',
  ...opciones
}).format(fecha)

const inicio = new Date(evento.inicio)
const dia = parte(inicio, { day: 'numeric' })
const vispera = parte(inicio.getTime() - 86400000, { day: 'numeric' })
const mes = parte(inicio, { month: 'long' }).slice(0, 3).toUpperCase()

export function IconoAlmanaque() {
  return (
    <svg className="icono almanaque" viewBox="0 0 80 80" aria-hidden="true">
      <path d="M17 74.5H63M14 71.5H66" strokeOpacity=".5" />
      <path d="M12 16Q12 12 16 12H64Q68 12 68 16V26H12Z" />
      <path d="M12 26V68H56L68 56V26M56 68V56H68" />
      <path d="M26 7V17M40 7V17M54 7V17" />
      <text className="dia" x="39" y="54">{dia}</text>
      <text className="mes" x="40" y="23.4">{mes}</text>
      <g className="hoja-cae">
        <path fill="#141416" d="M12 26H68V68H12Z" />
        <text className="dia" x="40" y="54">{vispera}</text>
      </g>
    </svg>
  )
}

export function IconoReloj() {
  return (
    <svg className="icono chico" viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="30" />
      <path d="M40 14V18M40 62V66M14 40H18M62 40H66" />
      <g className="gira">
        <path d="M40 40V21" />
      </g>
      <path d="M40 40L52 47" />
    </svg>
  )
}

export function IconoSalon() {
  return (
    <svg className="icono salon" viewBox="0 0 80 80" aria-hidden="true">
      <path d="M6 6H74M40 6V13" />
      <circle cx="40" cy="20" r="7" />
      <path d="M33.4 18H46.6M33.4 22.5H46.6M38 13.3Q35.6 20 38 26.7M42 13.3Q44.4 20 42 26.7" />
      <g className="rayo r1">
        <path d="M14 6L10 34M14 6L22 34" />
      </g>
      <g className="rayo r2">
        <path d="M66 6L58 34M66 6L70 34" />
      </g>
      <path d="M6 38H22V72H6ZM58 38H74V72H58ZM28 52H52V72H28ZM25 52H55M2 72H78" />
      <circle cx="35" cy="48" r="2.6" />
      <circle cx="45" cy="48" r="2.6" />
      <g className="parlante">
        <circle cx="14" cy="61" r="5.5" />
        <circle cx="66" cy="61" r="5.5" />
      </g>
      <circle cx="14" cy="47" r="3" />
      <circle cx="66" cy="47" r="3" />
      <circle cx="14" cy="61" r="1.4" />
      <circle cx="66" cy="61" r="1.4" />
    </svg>
  )
}

export function IconoVestir() {
  return (
    <svg className="icono vestir" viewBox="6 0 118 90" aria-hidden="true">
      <g className="falda">
        <path d="M27 12C28 7 32 7 34.5 11C37 7 41 7 42 12C42 19 40 25 39.5 31C42 45 52 66 58 82C44 88 25 88 11 82C17 66 27 45 29.5 31C29 25 27 19 27 12Z" />
        <path d="M29.5 31C33 33 36 33 39.5 31" />
        <path d="M31.5 33C30 50 26 68 21 84.500M34.5 33.500C34.5 52 34 70 33.5 86.300M37.5 33C39 50 43 68 47.5 84.7" strokeOpacity=".6" />
      </g>
      <path d="M80 9C76 12 69 13.5 66 17.5C63 23 61.5 40 60.5 58H67.5M100 9C104 12 111 13.5 114 17.5C117 23 118.5 40 119.5 58H112.5M70 30C71 40 69 50 67 80C75 83 84 83.5 90 81.5C96 83.5 105 83 113 80C111 50 109 40 110 30" />
      <path d="M80 9L74 22L79.5 24L77.5 27.5L90 53L102.5 27.5L100.5 24L106 22L100 9M80 9L90 48L100 9M90 53V81.5" />
      <path d="M71.5 60L79 61.5M108.5 60L101 61.5M103 36.5L108.5 35.5M104 36L105 32.5L106.5 34.5L107.5 32.5L108 35.5" strokeOpacity=".75" />
      <path d="M90 14.5C87 11.5 83.5 11 82 11.5C81.5 14.5 81.5 17 82 19.5C84.5 19.5 87.5 18.5 90 16.5C92.5 18.5 95.5 19.5 98 19.5C98.5 17 98.5 14.5 98 11.5C96.5 11 93 11.5 90 14.5Z" />
      <circle cx="92.5" cy="58" r=".9" />
      <circle cx="92.5" cy="66" r=".9" />
    </svg>
  )
}

export function IconoRegalo() {
  return (
    <svg className="icono regalo" viewBox="0 0 80 80" aria-hidden="true">
      <defs>
        <linearGradient id="adentro" x2="0" y1="1" y2="0">
          <stop stopColor="#fff6dc" stopOpacity=".75" />
          <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="brota" fill="url(#adentro)" stroke="none" d="M18 42L6 6H74L62 42L40 49Z" />
      <path d="M14 40L40 48L66 40M14 40V64L40 74L66 64V40M40 48V74" />
      <path d="M25 43.4V68.2M29 44.6V69.8M55 43.4V68.2M51 44.6V69.8" strokeOpacity=".7" />
      <g className="tapa">
        <path d="M11 33L40 42L69 33L40 25ZM11 33V39L40 48.500L69 39V33M40 42V48.5" />
        <path d="M23.5 36.900V43M28 38.300V44.500M56.5 36.900V43M52 38.300V44.5" strokeOpacity=".7" />
        <path d="M40 31C34 31 24 28 24 21C24 15 33 15 37 22C39 25.5 40 28 40 31C40 28 41 25.5 43 22C47 15 56 15 56 21C56 28 46 31 40 31M39 30.500C35 32 31 34 28.5 38M41 30.500C45 32 49 34 51.5 38M30 21.500C32 21 35 24 37.5 28M50 21.500C48 21 45 24 42.5 28" />
        <ellipse cx="40" cy="30" rx="2.6" ry="2" />
      </g>
    </svg>
  )
}

export function IconoEntrada() {
  return (
    <svg className="icono" viewBox="0 0 80 80" aria-hidden="true">
      <path d="M6 24H74V34A6 6 0 0 0 74 46V56H6V46A6 6 0 0 0 6 34Z" />
      <path d="M55 28V52" strokeDasharray="2.5 3.5" />
      <path className="tilde" pathLength="100" d="M20 41L28 49L43 32" />
    </svg>
  )
}

export function IconoCopiar({ listo }) {
  return (
    <svg className={listo ? 'listo' : undefined} viewBox="0 0 20 20" aria-hidden="true">
      <path className="hojas" d="M7 7H17V17H7ZM13 7V3H3V13H7" />
      <path className="hecho" d="M3 11L8 16L17 5" />
    </svg>
  )
}
