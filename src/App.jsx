import { Link, Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import CompareTray from './components/CompareTray.jsx'
import Home from './pages/Home.jsx'
import TeaDetail from './pages/TeaDetail.jsx'
import MapPage from './pages/MapPage.jsx'
import ComparePage from './pages/ComparePage.jsx'
import CreditsPage from './pages/CreditsPage.jsx'
import { CompareProvider } from './hooks/useCompare.jsx'
import { useDocumentTitle } from './hooks/useDocumentTitle.js'

function NotFound() {
  useDocumentTitle('Not found')
  return (
    <div className="py-24 text-center">
      <h1 className="text-4xl">Nothing steeping here</h1>
      <Link to="/" className="mt-4 inline-block underline underline-offset-4">
        Back to the atlas
      </Link>
    </div>
  )
}

export default function App() {
  return (
    <CompareProvider>
      <div className="flex min-h-screen flex-col">
        {/* Without this, reaching the grid from the keyboard means tabbing past
            the wordmark and four nav links on every single page. Parked
            off-screen with a transform rather than `sr-only`, because
            `focus:not-sr-only` loses to `sr-only` in the cascade and the link
            never actually appears. */}
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-[var(--fg)] px-4 py-2 text-sm text-[var(--bg)] transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto w-full max-w-7xl flex-1 px-4 pb-24 outline-none"
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tea/:slug" element={<TeaDetail />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/credits" element={<CreditsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <CompareTray />
        <Footer />
      </div>
    </CompareProvider>
  )
}
