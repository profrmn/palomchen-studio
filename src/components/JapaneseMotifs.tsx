import type { CSSProperties } from 'react'

/** Subtle decorative motifs — pure SVG, no data changes */

export function SeigaihaBg({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`motif-seigaiha ${className}`.trim()}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="seigaiha" x="0" y="0" width="40" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M0 20 Q10 0 20 20 Q30 0 40 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M0 20 Q10 8 20 20 Q30 8 40 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            opacity="0.55"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#seigaiha)" />
    </svg>
  )
}

export function FujiSilhouette({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`motif-fuji ${className}`.trim()}
      viewBox="0 0 320 120"
      aria-hidden="true"
      preserveAspectRatio="xMidYMax meet"
    >
      <path
        d="M0 120 L80 48 L110 72 L155 18 L210 78 L245 52 L320 120 Z"
        fill="currentColor"
      />
      <path
        d="M140 34 L155 18 L172 36 Q155 42 140 34 Z"
        fill="var(--washi, #F7F3EA)"
        opacity="0.85"
      />
    </svg>
  )
}

export function ToriiMark({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`motif-torii ${className}`.trim()}
      viewBox="0 0 64 64"
      aria-hidden="true"
      width="48"
      height="48"
    >
      <path
        d="M8 14 H56 M12 14 V18 H52 V14 M16 18 V52 M48 18 V52 M16 30 H48"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="square"
      />
      <path d="M6 10 H58" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

export function InkBrushDivider({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`motif-brush ${className}`.trim()}
      viewBox="0 0 320 28"
      aria-hidden="true"
    >
      <path
        d="M6 16 C48 4, 90 24, 140 12 S220 4, 260 16 S300 22, 314 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M24 20 C70 12, 110 22, 160 17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.45"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SakuraPetals() {
  const petals = [
    { left: '8%', delay: '0s', dur: '14s', size: 10 },
    { left: '22%', delay: '2s', dur: '16s', size: 8 },
    { left: '38%', delay: '5s', dur: '13s', size: 12 },
    { left: '55%', delay: '1s', dur: '15s', size: 9 },
    { left: '70%', delay: '3.5s', dur: '17s', size: 11 },
    { left: '86%', delay: '6s', dur: '14s', size: 8 },
  ]

  return (
    <div className="sakura-field" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="sakura-petal"
          style={
            {
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.dur,
              ['--petal-size']: `${p.size}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
