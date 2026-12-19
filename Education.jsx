import React from 'react'
import Appear from './Appear.jsx'
import Berkeley from './src/public/logos/berkeley.webp'
import Uba from './src/public/logos/uba.webp'
import Kit from './src/public/logos/kit.svg'
import TuBerlin from './src/public/logos/tu-berlin.webp'

const education = [
  {
    school: 'University of California, Berkeley',
    logo: Berkeley,
    degree: 'Master of Engineering in Electrical Engineering and Computer Science',
    dates: 'Aug 2026 – May 2027',
    facts: [
      ['Focus', 'Robotics and Embedded Software'],
      ['Courses', 'Robotics, Machine Learning, Robotic Manipulation & Interaction, Deep Reinforcement Learning'],
      ['Leadership', 'Robotics Affinity Group Leader, organizing site visits and workshops for a 70+ member community'],
    ],
  },
  {
    school: 'University of Buenos Aires',
    logo: Uba,
    degree: 'Bachelor degree in Electronics Engineering (6-year engineering degree)',
    dates: 'Mar 2019 – Apr 2025',
    facts: [
      ['GPA', '8.66 / 10 (US equivalent: 3.7 / 4.0)'],
      ['Thesis', 'Development of a Robust Reinforcement Learning-Based Motion Planner for Autonomous Robots in Novel Scenarios'],
      ['Final grade', '10 / 10'],
    ],
  },
  {
    school: 'Karlsruhe Institute of Technology',
    logo: Kit,
    degree: 'Full DAAD scholarship for study and research in reinforcement learning and robotics',
    dates: 'Oct 2023 – Oct 2024',
  },
  {
    school: 'Technical University of Berlin',
    logo: TuBerlin,
    degree: 'Exchange semester',
    dates: 'Oct 2022 – Mar 2023',
  },
]

export default function Education(){
  return (
    <div className="education">
      {education.map(({ school, logo, degree, dates, facts }) => (
        <Appear as="article" key={school} className={facts ? 'main-degree' : undefined}>
          <span className="logo"><img src={logo} alt="" /></span>
          <p className="when">{dates}</p>
          <h3>{school}</h3>
          <p className="org">{degree}</p>
          {facts && <dl>{facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>}
        </Appear>
      ))}
    </div>
  )
}
