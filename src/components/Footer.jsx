import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--line)] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 text-sm muted sm:flex-row sm:items-center">
        <p>
          Tea Atlas — a reference for 45 teas across seven families. Photos from Wikimedia Commons under
          public-domain and Creative Commons licences; see{' '}
          <Link to="/credits" className="underline underline-offset-2">
            credits
          </Link>
          .
        </p>
        <p className="sm:ml-auto sm:text-right">
          Health notes are general information, not medical advice.
        </p>
      </div>
    </footer>
  )
}
