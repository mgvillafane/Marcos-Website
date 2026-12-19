import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Analytics } from "@vercel/analytics/react"
import Header from './Header.jsx'
import Hero from './Hero.jsx'
import Appear from './Appear.jsx'
import RisingTitle from './RisingTitle.jsx'
import ProjectCard from './ProjectCard.jsx'
import Experience from './Experience.jsx'
import Education from './Education.jsx'
import { transition } from './motion.js'
import projects, { categories } from './src/data/projects.js'
import ProfilePic from './src/public/models/cards/marcos.webp'

const ProjectDetail = React.lazy(() => import('./ProjectDetail.jsx'))

const scholar = 'https://scholar.google.com/citations?user=55F5PJYAAAAJ&hl=en'
const awards = [
  ['Outstanding Student Award', 'University of Buenos Aires', 'Recognition for international awards during the Electronics Engineering program.'],
  ['DAAD Scholarship', 'German Academic Exchange Service', 'Full scholarship for study and research at Karlsruhe Institute of Technology.'],
  ['Distinguished Student', 'Cambridge IGCSE', 'Recognition for distinguished academic performance during the IGCSE examinations.'],
]

const Uni = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>

function HomePage(){
  const [category, setCategory] = React.useState('All')
  const filtered = React.useRef(false) // after a filter click, cards show at once instead of on scroll
  const shown = category === 'All' ? projects : projects.filter(project => project.categories.includes(category))

  React.useEffect(() => {
    document.title = 'Marcos Gómez Villafañe - Electrical Engineer and Computer Scientist'
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Header home />
      <main>
        <Hero>
          <section id="about" className="wrap">
            <Appear as="img" src={ProfilePic} width="486" height="701" alt="Marcos Gómez Villafañe" />
            <div data-read="">
              <RisingTitle>About me</RisingTitle>
              <Appear as="p">I'm an Electrical Engineer and Computer Scientist working on <em>robotics</em>, <em>embedded software</em> and <em>machine learning</em>.</Appear>
              <Appear as="p">
                I'm doing my MEng in EECS at <Uni href="https://eecs.berkeley.edu/">UC Berkeley</Uni>, after
                an Electronics Engineering degree at the <Uni href="https://www.uba.ar/">University of Buenos Aires</Uni>,
                a DAAD scholarship year at the <Uni href="https://www.kit.edu/english/">Karlsruhe Institute of Technology</Uni> and
                an exchange semester at <Uni href="https://www.tu.berlin/en/">TU Berlin</Uni>.
              </Appear>
              <Appear as="p">My work spans multi-agent reinforcement learning, autonomous vehicles, industrial robotics, signal processing and connected embedded systems.</Appear>
            </div>
          </section>
        </Hero>

        <section id="projects" className="wrap">
          <div className="projects-top">
            <RisingTitle>Projects</RisingTitle>
            <div className="tabs" role="group" aria-label="Filter projects">
              {categories.map(name => (
                <button key={name} type="button" aria-pressed={category === name} onClick={() => { filtered.current = true; transition(() => setCategory(name)) }}>{name}</button>
              ))}
            </div>
          </div>
          <div className={`grid${category === 'All' ? ' all' : ''}`}>
            {shown.map(project => <ProjectCard key={project.slug} project={project} skipAppear={filtered.current} />)}
          </div>
        </section>

        <section id="experience" className="wrap">
          <RisingTitle>Experience</RisingTitle>
          <Experience />
        </section>

        <section id="education" className="wrap">
          <RisingTitle>Education</RisingTitle>
          <Education />
        </section>

        <section id="awards" className="wrap">
          <RisingTitle>Publication and awards</RisingTitle>
          <a className="publication" href={scholar} target="_blank" rel="noopener noreferrer">
            <span className="publication-title">Disentangling Uncertainty for Safe Social Navigation using Deep Reinforcement Learning</span>
            <span className="org">IEEE IROS 2025, Hangzhou, China. Co-author, based on research at FZI.</span>
            <span className="more">Google Scholar</span>
          </a>
          <div className="awards">
            {awards.map(([name, org, text]) => (
              <Appear key={name}><h3>{name}</h3><p className="org">{org}</p><p>{text}</p></Appear>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap">
          <RisingTitle>Let's connect</RisingTitle>
          <p>I'm always interested in discussing robotics, AI, electronics projects, and new opportunities.</p>
          <a className="email" href="mailto:mgomezvillafane@gmail.com">mgomezvillafane@gmail.com</a>
          <div className="social">
            <a href="https://www.linkedin.com/in/marcos-g%C3%B3mez-villafa%C3%B1e-b8b1261a5/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/mgvillafane" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={scholar} target="_blank" rel="noopener noreferrer">Google Scholar</a>
          </div>
        </section>
      </main>
      <footer className="wrap">© {new Date().getFullYear()} Marcos Gómez Villafañe. <a href="/robot-licenses.txt">Robot model licenses</a></footer>
    </>
  )
}

export default function App(){
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/project/:projectId" element={
          <React.Suspense fallback={<p className="loading" role="status">Loading project...</p>}>
            <ProjectDetail />
          </React.Suspense>
        } />
      </Routes>
      <Analytics />
    </BrowserRouter>
  )
}
