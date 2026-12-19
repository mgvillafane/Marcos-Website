import React, { useEffect, useRef } from 'react'
import Appear from './Appear.jsx'
import Berkeley from './src/public/logos/berkeley.webp'
import Tenaris from './src/public/logos/tenaris.webp'
import Fzi from './src/public/logos/fzi.webp'
import DataEvo from './src/public/logos/dataevo.webp'
import P4d from './src/public/logos/p4d.webp'

const experiences = [
  {
    company: 'University of California, Berkeley',
    logo: Berkeley,
    role: 'Graduate Student Researcher',
    dates: 'Aug 2026 – Present',
    location: 'Berkeley, California, USA',
    tasks: [
      'Developing multi-agent reinforcement learning algorithms to coordinate autonomous vehicles in dense driving scenarios.',
      'Using JAX, PyTorch, and the Waymo Open Motion Dataset to synthesize safety-critical scenarios.'
    ]
  },
  {
    company: 'Techint Group – Tenaris',
    logo: Tenaris,
    role: 'Industrial Process Innovation Researcher',
    dates: 'Jul 2025 – Aug 2026',
    location: 'Buenos Aires, Argentina',
    tasks: [
      'Designed signal processing systems for automatic pipe quality testing, achieving micrometer precision, 4% measurement variance, and 25-second measurement cycles.',
      'Developed robot-to-pipe alignment algorithms that reduced variance by 50% and measurement error by 30%.'
    ]
  },
  {
    company: 'Forschungszentrum Informatik (FZI)',
    logo: Fzi,
    role: 'Research Assistant & Thesis Researcher',
    dates: 'Apr 2024 – Aug 2024',
    location: 'Karlsruhe, Germany',
    tasks: [
      'Improved the generalization of a PPO-based deep reinforcement learning algorithm, obtaining up to 1.3x higher rewards than classic PPO.',
      'Prevented over 60% of robot collisions in three novel scenarios with an uncertainty-based collision avoidance pipeline.',
      'Co-authored and published a peer-reviewed IROS 2025 paper on safe social navigation with deep reinforcement learning.'
    ]
  },
  {
    company: 'DataEvo',
    logo: DataEvo,
    role: 'Python and Shiny Developer',
    dates: 'May 2019 – Oct 2019',
    location: 'Buenos Aires, Argentina',
    tasks: [
      'Built Python data pipelines and interactive R/Shiny analytics dashboards for client reporting.'
    ]
  },
  {
    company: 'Programming for Design (P4D)',
    logo: P4d,
    role: 'Programming Intern',
    dates: 'Jan 2019 – Apr 2019',
    location: 'Buenos Aires, Argentina',
    tasks: [
      'Developed and improved website features using HTML, CSS, JavaScript.'
    ]
  }
]

export default function Experience(){
  const path = useRef(null), fill = useRef(null)

  // The line fills as you read down the list.
  useEffect(() => {
    const update = () => {
      if (!path.current) return // a last scroll event can arrive while the page is closing
      const box = path.current.getBoundingClientRect(), reading = window.innerHeight * 0.62
      fill.current.style.transform = `scaleY(${Math.max(0, Math.min(1, (reading - box.top) / box.height))})`
      path.current.querySelectorAll('.step').forEach(step => step.classList.toggle('on', step.getBoundingClientRect().top + 14 < reading))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="path" ref={path}>
      <div className="rail" aria-hidden="true"><div className="fill" ref={fill} /></div>
      <ol>
        {experiences.map(job => (
          <li key={job.company} className="step">
            <div>
              <p className="when">{job.dates}</p>
              <span className="logo"><img src={job.logo} alt="" /></span>
            </div>
            <Appear>
              <h3>{job.role}</h3>
              <p className="org">{job.company}</p>
              <p className="org">{job.location}</p>
              <ul>{job.tasks.map(task => <li key={task}>{task}</li>)}</ul>
            </Appear>
          </li>
        ))}
      </ol>
    </div>
  )
}
