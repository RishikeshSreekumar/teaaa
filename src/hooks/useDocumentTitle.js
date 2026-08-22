import { useEffect } from 'react'

const SUFFIX = 'Tea Atlas'
const DEFAULT_TITLE = 'Tea Atlas — teas of the world'

function setMeta(selector, content) {
  if (!content) return
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute('content', content)
}

/**
 * Every route shares one HTML shell, so without this the tab, the history entry
 * and anything that reads the page (bookmarks, shares, screen readers on load)
 * all say "Tea Atlas — teas of the world" whatever you are actually looking at.
 *
 * @param {string} [title]        page name, without the site suffix
 * @param {string} [description]  overrides the site description for this page
 */
export function useDocumentTitle(title, description) {
  useEffect(() => {
    const full = title ? `${title} — ${SUFFIX}` : DEFAULT_TITLE
    document.title = full
    setMeta('meta[property="og:title"]', full)
    setMeta('meta[name="twitter:title"]', full)
    if (description) {
      setMeta('meta[name="description"]', description)
      setMeta('meta[property="og:description"]', description)
      setMeta('meta[name="twitter:description"]', description)
    }
    setMeta('meta[property="og:url"]', window.location.href)
  }, [title, description])
}
