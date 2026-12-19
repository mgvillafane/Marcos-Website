import React from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience', wide: true },
  { id: 'education', label: 'Education', wide: true },
  { id: 'contact', label: 'Contact' },
]

// On the homepage the links scroll; on project pages they go back to the homepage.
export default function Header({ home = false }){
  const to = (id, props, children) => home
    ? <a key={id} href={`#${id}`} {...props}>{children}</a>
    : <Link key={id} to={id === 'hero' ? '/' : `/#${id}`} {...props}>{children}</Link>

  return (
    <header className="site-header">
      {to('hero', { className: 'brand', 'aria-label': 'Marcos Gomez Villafañe' }, <><img src="/icon.svg" width="26" height="26" alt="" /><span>Marcos Gomez Villafañe</span></>)}
      <nav aria-label="Main navigation">
        {links.map(link => to(link.id, { className: link.wide ? 'wide' : undefined }, link.label))}
        <ThemeToggle />
      </nav>
    </header>
  )
}
