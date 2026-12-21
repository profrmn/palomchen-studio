import { useId } from 'react'
import { useLanguage } from '../i18n'

type GatitoProps = {
  mood?: 'idle' | 'wave' | 'proud' | 'sleep'
  className?: string
  size?: number
}

/**
 * Gatito — based on the real cat: mostly white, ginger tabby cap & ringed tail,
 * green-gold eyes, pink nose/ears, slender build, maneki raised paw.
 */
export function Gatito({ mood = 'idle', className = '', size = 96 }: GatitoProps) {
  const { t } = useLanguage()
  const uid = useId().replace(/:/g, '')
  const white = `gatito-white-${uid}`
  const ginger = `gatito-ginger-${uid}`
  const raisePaw = mood === 'wave' || mood === 'proud' || mood === 'idle'

  return (
    <svg
      className={`gatito gatito--${mood} ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label={t('gatitoAria')}
    >
      <defs>
        <radialGradient id={white} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F7F4F0" />
          <stop offset="100%" stopColor="#E8E2DA" />
        </radialGradient>
        <linearGradient id={ginger} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8A05A" />
          <stop offset="45%" stopColor="#D4843A" />
          <stop offset="100%" stopColor="#B86A28" />
        </linearGradient>
      </defs>

      {/* long ringed ginger tail (behind body) */}
      <g className="gatito-tail">
        <path
          d="M72 88 C94 82, 108 60, 104 42 C102 32, 110 24, 114 30"
          fill="none"
          stroke={`url(#${ginger})`}
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* darker tabby rings */}
        <path d="M82 82 C88 76, 92 72, 94 68" fill="none" stroke="#9A5520" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
        <path d="M94 62 C97 56, 99 50, 100 45" fill="none" stroke="#9A5520" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
        <path d="M100 40 C101 35, 103 32, 105 29" fill="none" stroke="#9A5520" strokeWidth="2.8" strokeLinecap="round" opacity="0.7" />
        <path d="M108 28 C110 26, 112 27, 113 29" fill="none" stroke="#9A5520" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* slender body — white */}
      <ellipse
        cx="54"
        cy="84"
        rx="24"
        ry="20"
        fill={`url(#${white})`}
        stroke="#C9C0B6"
        strokeWidth="1.8"
      />

      {/* ginger patch on upper back / left shoulder (side) */}
      <path
        d="M34 72 C36 64, 42 60, 50 62 C54 66, 52 76, 46 80 C40 82, 34 78, 34 72 Z"
        fill={`url(#${ginger})`}
        opacity="0.95"
      />
      <path
        d="M38 68 C42 66, 46 67, 48 70"
        fill="none"
        stroke="#9A5520"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* head — white (slightly oval, elegant) */}
      <ellipse cx="54" cy="48" rx="24" ry="25" fill={`url(#${white})`} stroke="#C9C0B6" strokeWidth="1.8" />

      {/* ginger cap around ears / top of head, with white blaze */}
      <path
        d="M30 40 C28 26, 34 15, 42 17 C46 13, 50 19, 54 21 C58 19, 62 13, 66 17 C74 15, 80 26, 78 40 C72 34, 64 32, 54 34 C44 32, 36 34, 30 40 Z"
        fill={`url(#${ginger})`}
      />
      {/* white blaze down forehead */}
      <ellipse cx="54" cy="26" rx="4.2" ry="9.5" fill="#FFFFFF" />

      {/* ears — ginger backs, pink insides */}
      <path d="M28 40 L18 14 L44 30 Z" fill={`url(#${ginger})`} stroke="#9A5520" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M80 40 L90 14 L64 30 Z" fill={`url(#${ginger})`} stroke="#9A5520" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M30 36 L24 20 L40 30 Z" fill="#F5B8B0" />
      <path d="M78 36 L84 20 L68 30 Z" fill="#F5B8B0" />

      {/* soft cheeks */}
      <ellipse cx="38" cy="54" rx="6" ry="3.8" fill="#F4D4CE" opacity="0.55" />
      <ellipse cx="70" cy="54" rx="6" ry="3.8" fill="#F4D4CE" opacity="0.55" />

      {/* tiny ginger muzzle freckle (left) */}
      <ellipse cx="46" cy="56" rx="2" ry="1.5" fill="#D4843A" opacity="0.7" />

      {/* green-yellow eyes */}
      {mood === 'sleep' ? (
        <>
          <path d="M40 48 Q46 52 50 48" fill="none" stroke="#3A342C" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M58 48 Q64 52 68 48" fill="none" stroke="#3A342C" strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="45" cy="47" rx="4.8" ry="5.4" fill="#8BB83E" />
          <ellipse cx="63" cy="47" rx="4.8" ry="5.4" fill="#8BB83E" />
          <ellipse cx="45" cy="47" rx="2.1" ry="4" fill="#2A281F" />
          <ellipse cx="63" cy="47" rx="2.1" ry="4" fill="#2A281F" />
          <circle cx="46.5" cy="44.8" r="1.25" fill="#FFFDF6" />
          <circle cx="64.5" cy="44.8" r="1.25" fill="#FFFDF6" />
        </>
      )}

      {/* pink nose + soft mouth */}
      <path d="M54 54 L50.8 58.2 H57.2 Z" fill="#F0A0A8" />
      <path d="M54 58.2 Q48 63.5 42 59" fill="none" stroke="#A89890" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M54 58.2 Q60 63.5 66 59" fill="none" stroke="#A89890" strokeWidth="1.5" strokeLinecap="round" />

      {/* whiskers */}
      <path d="M36 55 H20" stroke="#B0A49A" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M36 59 H18" stroke="#B0A49A" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M72 55 H88" stroke="#B0A49A" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M72 59 H90" stroke="#B0A49A" strokeWidth="1.15" strokeLinecap="round" />

      {/* slim red collar + gold bell */}
      <path
        d="M36 68 Q54 77 72 68"
        fill="none"
        stroke="#C23A2B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="54" cy="73" r="3.6" fill="#C5A46E" stroke="#8A7340" strokeWidth="0.9" />
      <circle cx="54" cy="73" r="1.15" fill="#8A7340" />

      {/* ground paw (left) — white */}
      <ellipse
        className="gatito-paw gatito-paw--left"
        cx="40"
        cy="100"
        rx="8.5"
        ry="6"
        fill={`url(#${white})`}
        stroke="#C9C0B6"
        strokeWidth="1.6"
      />
      <ellipse cx="37" cy="101" rx="1.4" ry="1.7" fill="#F5B8B0" opacity="0.7" />
      <ellipse cx="41" cy="102" rx="1.4" ry="1.7" fill="#F5B8B0" opacity="0.7" />
      <ellipse cx="45" cy="101" rx="1.4" ry="1.7" fill="#F5B8B0" opacity="0.7" />

      {/* maneki raised paw (right) — white */}
      {raisePaw ? (
        <g className="gatito-paw gatito-paw--right gatito-paw--raised">
          <ellipse
            cx="88"
            cy="38"
            rx="8"
            ry="11.5"
            fill={`url(#${white})`}
            stroke="#C9C0B6"
            strokeWidth="1.6"
            transform="rotate(-22 88 38)"
          />
          <ellipse cx="84" cy="30" rx="1.9" ry="2.4" fill="#F5B8B0" opacity="0.8" />
          <ellipse cx="90" cy="28" rx="1.9" ry="2.4" fill="#F5B8B0" opacity="0.8" />
          <ellipse cx="95" cy="32" rx="1.9" ry="2.4" fill="#F5B8B0" opacity="0.8" />
        </g>
      ) : (
        <ellipse
          className="gatito-paw gatito-paw--right"
          cx="68"
          cy="100"
          rx="8.5"
          ry="6"
          fill={`url(#${white})`}
          stroke="#C9C0B6"
          strokeWidth="1.6"
        />
      )}
    </svg>
  )
}
