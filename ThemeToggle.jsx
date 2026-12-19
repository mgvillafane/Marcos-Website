import React, { useEffect, useState } from 'react'
import { transition } from './motion.js'

const root = document.documentElement
const saved = () => { try { return localStorage.getItem('theme') } catch { return null } }

// index.html sets data-theme before the first paint; this button switches it.
export default function ThemeToggle(){
  const [theme, setTheme] = useState(root.dataset.theme || 'dark')

  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: light)')
    const follow = event => {
      if (saved()) return
      root.dataset.theme = event.matches ? 'light' : 'dark'
      setTheme(root.dataset.theme)
    }
    system.addEventListener('change', follow)
    return () => system.removeEventListener('change', follow)
  }, [])

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    try { localStorage.setItem('theme', next) } catch { /* private mode: keep it for this page only */ }
    root.classList.add('theming')
    transition(() => { root.dataset.theme = next; setTheme(next) }).finally(() => root.classList.remove('theming'))
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle} aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {theme === 'light'
          ? <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4 8.2 8.2 0 1 0 20 14.2Z" />
          : <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></>}
      </svg>
    </button>
  )
}
