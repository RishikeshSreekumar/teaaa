import { NavLink, Link } from 'react-router-dom'
import { useCompare } from '../hooks/useCompare.jsx'

const linkClass = ({ isActive }) =>
  `rounded-full px-3 py-1.5 text-sm transition ${
    isActive ? 'bg-[var(--fg)] text-[var(--bg)]' : 'hover:bg-[var(--bg-2)]'
  }`

export default function Header() {
  const { slugs } = useCompare()

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
            <g className="steam-puff" style={{ transformOrigin: '20px 12px' }}>
              <path
                d="M16 13c0-3 3-3 3-6M23 13c0-3 3-3 3-6"
                fill="none"
                stroke="var(--color-tea-green)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
            <path
              d="M8 18h20v6a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8v-6Z"
              fill="var(--color-tea-oolong)"
              opacity="0.9"
            />
            <path
              d="M28 20h3a4 4 0 0 1 0 8h-3"
              fill="none"
              stroke="var(--color-tea-oolong)"
              strokeWidth="2"
            />
            <path d="M6 35h26" stroke="var(--color-tea-black)" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          </svg>
          <span className="font-[family-name:var(--font-display)] text-xl leading-none">
            Tea Atlas
            <span className="block text-[0.65rem] tracking-[0.22em] uppercase muted">teas of the world</span>
          </span>
        </Link>

        <nav className="ml-auto flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            Atlas
          </NavLink>
          <NavLink to="/map" className={linkClass}>
            Origins
          </NavLink>
          <NavLink to="/compare" className={linkClass}>
            Compare
            {slugs.length > 0 && (
              <span className="ml-1.5 rounded-full bg-[var(--color-tea-green)] px-1.5 text-xs text-white">
                {slugs.length}
              </span>
            )}
          </NavLink>
          <NavLink to="/credits" className={`${linkClass} hidden sm:inline-block`}>
            Credits
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
