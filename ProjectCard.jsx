import React from 'react'
import { Link } from 'react-router-dom'
import Status from './Status.jsx'
import Title from './Title.jsx'
import Appear from './Appear.jsx'

export default function ProjectCard({ project, skipAppear }){
  const { slug, title, status, desc, tech, image, still, imageAlt, imagePosition, demo, website, paper, github } = project
  const links = [['Live demo', demo], ['Website', website], ['Paper', paper], ['GitHub', github]].filter(([, url]) => url)
  const picture = <img src={image} alt={imageAlt || title} style={imagePosition ? { objectPosition: imagePosition } : undefined} loading="lazy" decoding="async" />

  return (
    <Appear as="article" className="card" skip={skipAppear} style={{ viewTransitionName: `card-${slug}` }}>
      <div className="card-image">
        {still ? <picture><source media="(prefers-reduced-motion: reduce)" srcSet={still} />{picture}</picture> : picture}
      </div>
      <div className="card-text">
        <h3><Link to={`/project/${slug}`}><Title>{title}</Title></Link></h3>
        <p className="card-desc">{desc}</p>
        <p className="card-tech">{tech}</p>
        <div className="card-foot">
          {status && <Status>{status}</Status>}
          {links.map(([label, url]) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${title}`}>{label}</a>
          ))}
        </div>
      </div>
    </Appear>
  )
}
