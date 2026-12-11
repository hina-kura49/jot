import icon from '@/assets/brand/jot-icon-256.png'
import type { WelcomePage } from './welcome-store'
import type { WelcomeText } from './welcome-text'

// The big pictures at the top of the welcome guide. Drawn in white on Jot's blue band, so they
// read the same in light and dark mode.

const W = 'rgb(255 255 255 / 0.96)'
const SOFT = 'rgb(255 255 255 / 0.28)'
const INK = '#1d4fd8'
const MUTED = '#7c8db0'

export function WelcomeArt({ page, text, ready, captureKey, findKey }: { page: WelcomePage; text: WelcomeText; ready: boolean; captureKey: string; findKey: string }) {
  switch (page) {
    case 'welcome':
      return <Welcome />
    case 'place':
      return <Place ready={ready} />
    case 'write':
      return <Write text={text} />
    case 'find':
      return <Find text={text} findKey={findKey} />
    case 'capture':
      return <Capture text={text} captureKey={captureKey} />
  }
}

function Svg({ children, label }: { children: React.ReactNode; label?: string }) {
  return (
    <svg viewBox="0 0 420 220" className="welcome-art h-full max-h-[220px] w-full max-w-[420px]" role="img" aria-hidden={label ? undefined : true} aria-label={label}>
      <defs>
        <filter id="welcome-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0b2a7a" floodOpacity="0.35" />
        </filter>
      </defs>
      {children}
    </svg>
  )
}

function Welcome() {
  return (
    <Svg>
      {/* Notes floating around the app icon */}
      <g filter="url(#welcome-shadow)">
        <g transform="translate(62 70) rotate(-10)">
          <rect width="78" height="96" rx="10" fill={W} />
          <rect x="12" y="16" width="44" height="8" rx="4" fill={INK} />
          <rect x="12" y="34" width="54" height="5" rx="2.5" fill={MUTED} opacity="0.6" />
          <rect x="12" y="46" width="40" height="5" rx="2.5" fill={MUTED} opacity="0.6" />
          <rect x="12" y="58" width="48" height="5" rx="2.5" fill={MUTED} opacity="0.6" />
        </g>
        <g transform="translate(284 64) rotate(9)">
          <rect width="78" height="96" rx="10" fill={W} />
          <rect x="12" y="16" width="36" height="8" rx="4" fill={INK} />
          <rect x="12" y="36" width="9" height="9" rx="2" fill="none" stroke={INK} strokeWidth="2" />
          <rect x="27" y="38" width="36" height="5" rx="2.5" fill={MUTED} opacity="0.6" />
          <rect x="12" y="52" width="9" height="9" rx="2" fill={INK} />
          <rect x="27" y="54" width="30" height="5" rx="2.5" fill={MUTED} opacity="0.6" />
        </g>
        <image href={icon} x="140" y="40" width="140" height="140" />
      </g>
    </Svg>
  )
}

function Place({ ready }: { ready: boolean }) {
  return (
    <Svg>
      <g filter="url(#welcome-shadow)">
        {/* A folder named Jot, with notes going in */}
        <path d="M120 70 h62 l14 14 h104 a12 12 0 0 1 12 12 v86 a12 12 0 0 1 -12 12 h-180 a12 12 0 0 1 -12 -12 v-100 a12 12 0 0 1 12 -12z" fill={W} />
        <g transform="translate(150 40) rotate(-6)">
          <rect width="58" height="70" rx="8" fill="#e9f0fb" />
          <rect x="10" y="12" width="30" height="6" rx="3" fill={INK} />
          <rect x="10" y="26" width="38" height="4" rx="2" fill={MUTED} opacity="0.6" />
        </g>
        <g transform="translate(214 34) rotate(5)">
          <rect width="58" height="70" rx="8" fill="#e9f0fb" />
          <rect x="10" y="12" width="26" height="6" rx="3" fill={INK} />
          <rect x="10" y="26" width="36" height="4" rx="2" fill={MUTED} opacity="0.6" />
        </g>
        <path d="M108 104 h204 a12 12 0 0 1 12 12 l-8 66 a12 12 0 0 1 -12 10 h-188 a12 12 0 0 1 -12 -10 l-8 -66 a12 12 0 0 1 12 -12z" fill={W} />
        <text x="210" y="160" textAnchor="middle" fontSize="28" fontWeight="700" fill={INK}>
          Jot
        </text>
      </g>
      {ready && (
        <g transform="translate(318 66)">
          <circle r="22" fill="#ffffff" />
          <circle r="17" fill="#16a34a" />
          <path d="M-8 0 l5 6 l11 -12" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </Svg>
  )
}

function Write({ text }: { text: WelcomeText }) {
  const s = text.write.sample
  return (
    <Svg>
      <g filter="url(#welcome-shadow)">
        <rect x="70" y="26" width="280" height="172" rx="14" fill={W} />
      </g>
      <text x="96" y="66" fontSize="15" fill={MUTED} fontFamily="ui-monospace, monospace">
        #
      </text>
      <text x="114" y="68" fontSize="22" fontWeight="700" fill="#0e1a33">
        {s.heading}
      </text>
      <text x="96" y="104" fontSize="17" fill={INK} fontFamily="ui-monospace, monospace">
        {s.text}
      </text>
      <rect x="108" y="88" width="2" height="20" fill={INK}>
        <animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite" />
      </rect>
      {/* The block menu that "/" opens */}
      <g filter="url(#welcome-shadow)">
        <rect x="118" y="114" width="150" height="76" rx="10" fill="#ffffff" stroke="rgb(50 90 170 / 0.18)" />
      </g>
      <rect x="124" y="120" width="138" height="22" rx="6" fill={INK} />
      {s.menu.map((item, i) => (
        <text key={item} x="136" y={136 + i * 22} fontSize="13" fill={i === 0 ? '#ffffff' : '#0e1a33'}>
          {item}
        </text>
      ))}
    </Svg>
  )
}

function Find({ text, findKey }: { text: WelcomeText; findKey: string }) {
  return (
    <Svg>
      <Keycap x={164} y={18} w={92} label={findKey} />
      <g filter="url(#welcome-shadow)">
        <rect x="60" y="78" width="300" height="124" rx="14" fill={W} />
      </g>
      <circle cx="86" cy="104" r="8" stroke={MUTED} strokeWidth="2.5" fill="none" />
      <path d="M92 110 l6 6" stroke={MUTED} strokeWidth="2.5" strokeLinecap="round" />
      <text x="108" y="110" fontSize="16" fill="#0e1a33">
        {text.find.sample}
      </text>
      <rect x="72" y="124" width="276" height="1" fill="rgb(50 90 170 / 0.18)" />
      <rect x="72" y="132" width="276" height="28" rx="7" fill={INK} />
      <rect x="84" y="142" width="10" height="10" rx="2" fill="#ffffff" opacity="0.9" />
      <rect x="102" y="143" width="120" height="7" rx="3.5" fill="#ffffff" opacity="0.9" />
      <rect x="84" y="174" width="10" height="10" rx="2" fill={MUTED} opacity="0.6" />
      <rect x="102" y="175" width="160" height="7" rx="3.5" fill={MUTED} opacity="0.5" />
    </Svg>
  )
}

function Capture({ text, captureKey }: { text: WelcomeText; captureKey: string }) {
  const keys = captureKey.includes('+') ? captureKey.split('+') : ['⌃', '⌥', 'Space']
  const widths = keys.map((k) => (k.length > 2 ? 96 : 60))
  const total = widths.reduce((a, b) => a + b, 0) + (keys.length - 1) * 10
  const lefts = widths.map((_, i) => 210 - total / 2 + widths.slice(0, i).reduce((a, b) => a + b + 10, 0))
  return (
    <Svg>
      {keys.map((k, i) => (
        <Keycap key={k} x={lefts[i]} y={14} w={widths[i]} label={k} />
      ))}
      {/* The small capture window, and the note it adds to */}
      <g filter="url(#welcome-shadow)">
        <rect x="56" y="98" width="170" height="92" rx="12" fill={W} />
      </g>
      <circle cx="72" cy="112" r="4" fill="#ef4444" />
      <circle cx="84" cy="112" r="4" fill="#f59e0b" />
      <circle cx="96" cy="112" r="4" fill="#22c55e" />
      <text x="72" y="150" fontSize="17" fill="#0e1a33">
        {text.capture.sample}
      </text>
      <path d="M240 144 h46" stroke={W} strokeWidth="4" strokeLinecap="round" strokeDasharray="0.1 10" />
      <path d="M284 136 l8 8 l-8 8" stroke={W} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g filter="url(#welcome-shadow)">
        <rect x="302" y="92" width="80" height="100" rx="10" fill={W} />
      </g>
      <text x="314" y="116" fontSize="13" fontWeight="700" fill={INK}>
        Inbox
      </text>
      <rect x="314" y="128" width="54" height="5" rx="2.5" fill={MUTED} opacity="0.6" />
      <rect x="314" y="140" width="44" height="5" rx="2.5" fill={MUTED} opacity="0.6" />
      <rect x="314" y="152" width="56" height="5" rx="2.5" fill={INK} />
    </Svg>
  )
}

function Keycap({ x, y, w, label }: { x: number; y: number; w: number; label: string }) {
  return (
    <g filter="url(#welcome-shadow)">
      <rect x={x} y={y} width={w} height="56" rx="12" fill={W} />
      <rect x={x} y={y + 46} width={w} height="10" rx="5" fill={SOFT} />
      <text x={x + w / 2} y={y + 36} textAnchor="middle" fontSize={label.length > 3 ? 18 : 24} fontWeight="600" fill={INK}>
        {label}
      </text>
    </g>
  )
}

/** Small picture next to the "move Jot to Applications" steps */
export function MoveToApplicationsArt() {
  return (
    <svg viewBox="0 0 220 70" className="h-[70px] w-[220px] shrink-0" aria-hidden>
      <image href={icon} x="8" y="7" width="56" height="56" />
      <path d="M78 35 h56" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.1 8" />
      <path d="M132 28 l8 7 l-8 7" stroke="#2563eb" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M156 18 h18 l6 6 h26 a5 5 0 0 1 5 5 v26 a5 5 0 0 1 -5 5 h-50 a5 5 0 0 1 -5 -5 v-32 a5 5 0 0 1 5 -5z" fill="#2563eb" />
      <text x="181" y="50" textAnchor="middle" fontSize="22" fontWeight="700" fill="#ffffff">
        A
      </text>
    </svg>
  )
}
