import type { CSSProperties, ReactNode } from 'react'
import { getDictionary } from '@/lib/i18n'
import { localePath, type Locale } from '@/lib/locales'
import { projects, type Project } from '@/lib/projects'

/** Seconds for one revolution. Shared by all planets, so their labels never collide. */
const ORBIT_TIME = 80
/** Orbit radii as a percentage of the container width. */
const INNER_ORBIT = 23
const OUTER_ORBIT = 40

type PlanetLook = {
  /** Radius inside the 100×100 planet box. */
  radius: number
  /** Highlight, body and edge colours. */
  colors: [string, string, string]
  accent: string
  surface: ReactNode
  hasRing?: boolean
}

const LOOKS: PlanetLook[] = [
  {
    // Blue world with continents and clouds
    radius: 21,
    colors: ['#7dd3fc', '#2563eb', '#1e1b6b'],
    accent: '#7dd3fc',
    surface: (
      <>
        <path d="M30 40c6-8 14-9 18-5s-1 8 3 11 1 9-5 9-6 6-11 3-9-10-5-18Z" fill="#34d399" opacity="0.75" />
        <path d="M58 47c5-4 12-2 14 3s-2 14-8 16-7-4-6-8-4-8 0-11Z" fill="#34d399" opacity="0.65" />
        <path d="M28 57c10-4 18 2 27-1s12-2 18 0M36 35c8 2 14-2 24 1" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.5" />
      </>
    ),
  },
  {
    // Golden gas giant with a ring
    radius: 17,
    colors: ['#fef3c7', '#f59e0b', '#7c2d12'],
    accent: '#fcd34d',
    hasRing: true,
    surface: (
      <g transform="rotate(-18 50 50)">
        <rect x="25" y="38" width="50" height="4" fill="#fff7ed" opacity="0.45" />
        <rect x="25" y="46" width="50" height="6" fill="#9a3412" opacity="0.4" />
        <rect x="25" y="56" width="50" height="3" fill="#fff7ed" opacity="0.3" />
        <rect x="25" y="61" width="50" height="4" fill="#9a3412" opacity="0.35" />
      </g>
    ),
  },
  {
    // Violet world with craters
    radius: 20,
    colors: ['#f0abfc', '#9333ea', '#3b0764'],
    accent: '#e9a8ff',
    surface: (
      <g fill="#4c1d95" opacity="0.55">
        <circle cx="42" cy="42" r="5" />
        <circle cx="58" cy="54" r="6.5" />
        <circle cx="43" cy="60" r="3" />
        <circle cx="59" cy="38" r="2.5" />
        <circle cx="34" cy="52" r="2" />
      </g>
    ),
  },
  {
    // Ocean world with waves
    radius: 22,
    colors: ['#a7f3d0', '#0d9488', '#083344'],
    accent: '#6ee7d8',
    surface: (
      <g fill="none" stroke="#ccfbf1" strokeLinecap="round" opacity="0.55">
        <path d="M26 41c6-5 10 4 17 0s10-4 16 0 9 2 14-1" strokeWidth="2.5" />
        <path d="M26 51c7-5 11 4 18 0s10-5 16 0 9 3 14-1" strokeWidth="3.5" opacity="0.7" />
        <path d="M28 61c6-4 10 4 16 0s10-4 15 0 8 2 12-1" strokeWidth="2" />
      </g>
    ),
  },
]

function RingHalf({ front }: { front?: boolean }) {
  return (
    <g transform="rotate(-18 50 50)" fill="none">
      <path d={`M21 50A29 8 0 0 ${front ? 0 : 1} 79 50`} stroke="#fde68a" strokeWidth="2.6" opacity="0.85" />
      <path d={`M25 50A25 6 0 0 ${front ? 0 : 1} 75 50`} stroke="#d97706" strokeWidth="1.6" opacity="0.7" />
    </g>
  )
}

type ProjectPlanetProps = { project: Project; look: PlanetLook; id: string; locale: Locale }

function ProjectPlanet({ project, look, id, locale }: ProjectPlanetProps) {
  const { home } = getDictionary(locale)
  const { radius, colors, accent, surface, hasRing } = look
  const external = Boolean(project.url)

  return (
    <a
      href={project.url ?? localePath(locale, '/projects')}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      aria-label={`${project.title} — ${external ? home.openSite : home.aboutProject}`}
      className="group pointer-events-auto relative block size-[max(96px,26cqw)] rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/60"
    >
      <span className="absolute inset-0 block transition-transform duration-500 group-hover:scale-110">
        {/* Atmosphere */}
        <span
          className="absolute inset-[14%] rounded-full opacity-40 blur-md transition-opacity duration-500 group-hover:opacity-80"
          style={{ background: `radial-gradient(circle, ${colors[1]} 45%, transparent 72%)` }}
        />

        {/* Surface: stays upright while the planet travels */}
        <svg viewBox="0 0 100 100" className="orbit-counter absolute inset-0 size-full" aria-hidden="true">
          <defs>
            <radialGradient id={`${id}-body`}>
              <stop offset="0" stopColor={colors[0]} />
              <stop offset="0.6" stopColor={colors[1]} />
              <stop offset="1" stopColor={colors[2]} />
            </radialGradient>
            <clipPath id={`${id}-clip`}>
              <circle cx="50" cy="50" r={radius} />
            </clipPath>
          </defs>
          {hasRing && <RingHalf />}
          <circle cx="50" cy="50" r={radius} fill={`url(#${id}-body)`} />
          <g clipPath={`url(#${id}-clip)`}>{surface}</g>
        </svg>

        {/* Light: this layer turns with the orbit, so the lit side always faces the sun */}
        <span
          className="absolute rounded-full"
          style={{
            inset: `${50 - radius}%`,
            background:
              'radial-gradient(circle at 50% 92%, rgba(255,247,214,0.6), rgba(255,247,214,0.08) 38%, rgba(2,2,12,0.45) 66%, rgba(2,2,12,0.88) 100%)',
          }}
        />
        {hasRing && (
          <svg viewBox="0 0 100 100" className="orbit-counter absolute inset-0 size-full" aria-hidden="true">
            <RingHalf front />
          </svg>
        )}

        {/* The name circles the planet like a moon */}
        <span className="orbit-counter absolute inset-0 block">
          <svg viewBox="0 0 100 100" className="label-spin size-full overflow-visible" aria-hidden="true">
            <defs>
              <path id={`${id}-label`} d="M50 87A37 37 0 0 1 50 13A37 37 0 0 1 50 87" />
            </defs>
            <circle cx="50" cy="50" r="40.5" fill="none" stroke={accent} strokeWidth="0.4" strokeDasharray="0.4 3" strokeLinecap="round" opacity="0.6" />
            {/* Moon, opposite the middle of the name */}
            <circle cx="50" cy="90.5" r="5" fill={accent} opacity="0.18" />
            <circle cx="50" cy="90.5" r="2.4" fill="#f8fafc" />
            <text
              fill={accent}
              stroke="#020205"
              strokeWidth="2.5"
              paintOrder="stroke"
              strokeLinejoin="round"
              fontSize="11.5"
              fontWeight="600"
              letterSpacing="0.5"
              textAnchor="middle"
              className="font-display"
            >
              <textPath href={`#${id}-label`} startOffset="50%">
                {project.title}
              </textPath>
            </text>
          </svg>
        </span>
      </span>
    </a>
  )
}

export function SolarSystem({ locale }: { locale: Locale }) {
  const step = projects.length > 1 ? (OUTER_ORBIT - INNER_ORBIT) / (projects.length - 1) : 0

  return (
    <div
      role="group"
      aria-label={getDictionary(locale).home.planetsLabel}
      className="solar-system @container relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[580px]"
    >
      {/* Sun */}
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 size-[13cqw] -translate-x-1/2 -translate-y-1/2">
        <div
          className="sun-corona absolute -inset-[130%] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(250,204,21,0.42) 12%, rgba(245,158,11,0.16) 34%, rgba(234,88,12,0.05) 52%, transparent 68%)',
          }}
        />
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at 42% 38%, #fffbeb, #fde047 32%, #f59e0b 74%, #ea580c)',
            boxShadow: '0 0 24px 4px rgba(250,204,21,0.55), 0 0 64px 14px rgba(245,158,11,0.3)',
          }}
        />
      </div>

      {projects.map((project, i) => {
        const look = LOOKS[i % LOOKS.length]
        const diameter = `${(INNER_ORBIT + step * i) * 2}%`
        // A negative delay starts each planet at its own point of the orbit.
        const style = {
          width: diameter,
          height: diameter,
          '--orbit-time': `${ORBIT_TIME}s`,
          '--orbit-delay': `${-(ORBIT_TIME * (i / projects.length + 0.09)).toFixed(2)}s`,
          '--label-delay': `${-i * 3}s`,
        } as CSSProperties

        return (
          <div
            key={project.title}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]"
            style={style}
          >
            <div className="orbit-spin relative size-full">
              {/* Glowing trail behind the planet */}
              <div
                aria-hidden="true"
                className="absolute -inset-px rounded-full opacity-70"
                style={{
                  background: `conic-gradient(transparent 62%, ${look.accent})`,
                  mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))',
                }}
              />
              <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                <ProjectPlanet project={project} look={look} id={`planet-${i}`} locale={locale} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
