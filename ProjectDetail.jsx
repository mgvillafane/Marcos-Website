import React, { Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from './Header.jsx'
import Status from './Status.jsx'
import Title from './Title.jsx'
import SmartlockImg from './src/public/models/cards/smartlock.webp'
import RFAmpImg from './src/public/models/cards/amplifier.webp'
import LoopTestGif from './src/public/models/cards/planner.webp'
import PenduloImg from './src/public/models/cards/pendulum.webp'
import MultistageImg from './src/public/models/cards/regulator.webp'
import AntennaAIImg from './src/public/models/cards/basestation.webp'
import PaperSearchImg from './src/public/models/cards/papersearch.svg'
import TUBerlinImg from './src/public/models/TUBerlin.png'
import AstarFinished from './src/public/models/cards/astar.webp'
import multistageDownloadUrl from './src/public/models/tp-c2.stl?url'
import nudgeurway from './src/data/nudgeurway.js'
import wasteClassification from './src/data/wasteClassification.js'
import ur7eBenchmark from './src/data/ur7eBenchmark.js'
import marlav from './src/data/marlav.js'

const ModelViewer = React.lazy(() => import('./ModelViewer.jsx'))

const projectsData = {
  [marlav.slug]: marlav,
  [ur7eBenchmark.slug]: ur7eBenchmark,
  [wasteClassification.slug]: wasteClassification,
  nudgeurway,
  waymind: nudgeurway,
  'smartlock-intelligent-lock': {
    title: 'Smartlock - An IoT Wi-Fi Doorlock',
    desc: 'C++ IoT smart lock with RFID, keypad, Wi-Fi connectivity, and a dashboard for real-time access monitoring.',
    tech: 'React, Node.js, MongoDB',
    image: SmartlockImg,
    github: 'https://github.com/mgvillafane/SE_TP_Smartlock',
    youtube: 'https://www.youtube.com/watch?v=X5LYxJknXuw',
    coauthors: '',
    overview: 'An intelligent IoT lock system that combines hardware design with web technologies to provide secure, remote-controlled access management. The system features real-time access tracking, user authentication, and a comprehensive dashboard for monitoring lock activities.',
    features: [
      'Remote unlock/lock control via web dashboard',
      'Real-time access logs and activity tracking',
      'Multi-user support with role-based permissions',
      'Secure encryption for all communications',
      'Mobile-responsive dashboard interface',
      'Emergency override and backup access codes'
    ],
    outcomes: [
      'Fully functional prototype with field testing',
      'Demonstrated at electronics showcase with 50+ visitors',
      'Published on GitHub with complete documentation',
      'Video demonstration viewed by engineering community',
      'Patent-pending design for smart lock mechanism',
      'Successfully integrated IoT connectivity'
    ],
    
  },
  'astar-orientation-estimation': {
    title: 'ASTAR - Orientation Estimation of Nanosatellites',
    desc: 'CubeSat attitude estimation using sensor fusion with multiple sensors for precise orientation.',
    tech: 'Python, FreeCAD, LTspice, MATLAB',
    image: AstarFinished,
    github: 'https://github.com/mgvillafane/ASTAR',
    coauthors: '',
    overview: 'ASTAR is an advanced attitude estimation system designed for CubeSat nanosatellites. It uses multi-sensor fusion algorithms to accurately determine the satellite\'s 3D orientation in space, critical for communication and payload operations. The system implements complementary filters and Kalman filters for robust estimation.',
    features: [
      'Multi-sensor fusion (IMU, magnetometer, light sensor)',
      'TRIAD algorithm',
      'Kalman Filter for noise reduction',
      'Self-made PCB',
      'Self-made light sensor'

    ],
    outcomes: [
      'Working prototype',
    ]

  },
  'multistage-voltage-regulator': {
    title: 'Multistage Voltage Regulator',
    desc: '3-stage amplifier design with precise voltage regulation and compensation networks.',
    tech: 'KiCad, LTspice, PCB Design, Analog Electronics',
    image: MultistageImg,
    github: '',
    download: {
      url: multistageDownloadUrl,
      label: 'Download 3D Model (.STL)',
      filename: 'tp-c2.stl',
    },
    model3d: true,
    coauthors: 'Agustin Pessina, Ezequiel Rodriguez',
    overview: 'A sophisticated voltage regulation circuit implementing a 3-stage amplifier with active compensation networks. Designed for stable voltage output with minimal ripple and fast transient response. The circuit includes feedback compensation, short-circuit protection, and thermal management features.',
    features: [
      'Two-stage amplification with active compensation',
      'Output voltage stability within 1% tolerance',
      'Low dropout voltage',
      'Short-circuit current limiting protection',
      'Overvoltage and Undervoltage protection (OVLO and UVLO)',
      'PCB layout optimized for signal integrity'
    ],
    outcomes: [
      'Achieved Stable + regulated output',
      'Successfully fabricated and tested PCB',
      'Low Dropout Voltage of 0.21V achieved',
      'Efficiency of 99,13%',
      'Working Current Foldback, OVLO and UVLO'
    ]

  },
  'high-frequency-amplifier': {
    title: 'High Frequency Amplifier',
    desc: 'Broadband RF amplifier design optimized for MHz range applications.',
    tech: 'Keysight ADS, PCB Design, RF Electronics, Simulation',
    image: RFAmpImg,
    github: '',
    coauthors: '',
    overview: 'A high-performance RF amplifier designed for broadband operation in the MHz frequency range. Features include impedance matching networks, gain optimization, and noise figure minimization. The design was validated using Keysight ADS simulations and prototype testing.',
    features: [
      'Broadband operation from 10 MHz to 1 GHz',
      'Gain of 20 dB with minimal harmonic distortion',
      'Optimized impedance matching for 50Ω systems',
      'Low noise figure suitable for sensitive receivers',
      'Stable gain across temperature variations',
      'Compact PCB design for integration'
    ],
    outcomes: [
      'Fabricated and measured prototype PCB',
      'Achieved measured gain within 1dB of simulation',
      'Noise figure optimized to 3dB across band',
      'Demonstrated excellent return loss characteristics',
      'Successfully integrated into test equipment',
      'Technical documentation and reference designs published'
    ]

  },
  'robust-motion-planner': {
    title: 'Robust Motion Planner for Autonomous Robots',
    desc: 'Reinforcement learning-based motion planning with collision avoidance for novel environments.',
    tech: 'PyTorch, ROS, Gazebo, Deep Reinforcement Learning',
    image: LoopTestGif,
    github: '',
    coauthors: '',
    overview: 'An advanced motion planning system for autonomous robots using deep reinforcement learning (PPO algorithm). The system learns to navigate complex environments while avoiding collisions and optimizing for smooth, efficient paths. Trained in simulation with transfer to real robots.',
    features: [
      'Deep reinforcement learning using Proximal Policy Optimization (PPO)',
      'Real-time collision avoidance in dynamic environments',
      'Generalization to unseen obstacle configurations',
      'Uncertainty estimation with two estimation methods: MC-Dropout and Deep Ensembles',
      'Control algorithm for policy switching and collision avoidance',
    ],
    outcomes: [
      'Over 60% collision reduction in 3 novel scenarios',
      'Published research at IEEE IROS 2025',
      'Disentangled uncertainty into epistemic predictive and aleatoric uncertainty',
      'Implemented policy switching based on uncertainty estimation',
      'Identified sources of uncertainty during the motion planning of the DRL policy'
    ]

  },
  'pendulum-control-system': {
    title: 'Pendulum Control System',
    desc: 'Control system for stabilizing pendulum using 3 types of control algorithms.',
    tech: 'Control Theory, IMU, MATLAB, Arduino',
    image: PenduloImg,
    github: 'https://github.com/mgvillafane/Pendulum_controller',
    coauthors: 'Alexis Romero, Manuel Rodriguez',
    overview: 'A control system for the pendulum problem, implementing both classical P, PI and PID control as well as discrete control algorithms. The system includes real-time hardware control, sensor feedback processing, and visualization of system dynamics with data from an IMU.',
    features: [
      'P, PI and PID controllers',
      'Fast control against system perturbations',
      'Real-time sensor fusion from accelerometer and gyroscope',
      'Live data visualization',
    ],
    outcomes: [
      'Robust performance with several types of controllers',
      'Response time under 1s to disturbances',
      'Comprehensive control analysis documentation, analyzing the performance of different controllers',
      'Open-source implementation'
    ]
    
  },
  'vector-based-paper-search': {
    title: 'ArXiv Research Assistant: Semantic Paper Search and RAG',
    desc: 'Semantic search and retrieval-augmented generation for arXiv research papers.',
    tech: 'Python, Google Gemini API (gemini-2.0-flash), text-embedding-004, ChromaDB, PyMuPDF, RAG',
    image: PaperSearchImg,
    github: 'https://github.com/mgvillafane/Google-GenAI-Competition',
    coauthors: '',
    overview: 'A research assistant built for a five-day Google GenAI competition. The pipeline embeds arXiv title and abstract pairs with Google\'s text-embedding-004 model, stores them in ChromaDB, and uses Gemini 2.0 Flash to answer questions grounded in retrieved papers.',
    features: [
      'Semantic search using vector embeddings',
      '10,000 arXiv papers indexed into a ChromaDB vector store',
      'Top-5 nearest-neighbour retrieval validated by round-trip queries',
      'PDF ingestion through PyMuPDF for paper-based queries',
      'Automatic retry and backoff for 429 and 503 quota errors',
    ],
    outcomes: [
      'Batched embeddings at 100 documents per API call within the service limit',
      'Responses grounded in retrieved documents rather than unsupported claims',
    ]

  },
  'antenna-position-estimator': {
    title: 'Cellular Base-Station Location Estimation with Differential Evolution',
    desc: 'Differential Evolution for estimating cellular base-station locations from GPS and timing-advance measurements.',
    tech: 'Python, Signal Processing',
    image: AntennaAIImg,
    github: '',
    coauthors: 'Morris Priester',
    overview: 'A Python implementation of Differential Evolution for estimating cellular base-station locations from GPS and timing-advance measurements, achieving approximately 50 m localization error.',
    features: [
      'Differential Evolution',
      'Vienna Simulation',
    ],
    outcomes: [
      'Achieved high precision with limited intensity data',
    
    ]

  },

  'IoT-Traffic-Sensor-Reboot': {
    title: 'IOT-Based Dashboard and Reboot System for Roadside Traffic Sensors',
    desc: 'A system for monitoring and managing roadside traffic sensors using IoT technologies.',
    tech: 'Python, IoT, MQTT, C++',
    image: TUBerlinImg,
    github: '',
    coauthors: '',
    overview: 'A system for monitoring and managing roadside traffic sensors using IoT technologies. The system includes a dashboard for real-time monitoring of sensor status, a hardware interface for remote rebooting of sensors, and an automated alert system for sensor failures. ',
    features: [
      'Dashboard for real-time monitoring of traffic sensor status',
      'Hardware interface for remote rebooting of roadside sensors',
      'Automated alert system for sensor failures',
      'Integration with 5G networks',
    ],
    outcomes: [
      'Successful hardware rebooting of failing roadside traffic sensors',
      'Created a scalable dashboard for monitoring sensor status and gathering data',
    ]

  },
}

export default function ProjectDetail() {
  const { projectId } = useParams()
  const [activeSection, setActiveSection] = React.useState('overview')
  
  const project = projectsData[projectId] || {
    title: 'Project Not Found',
    desc: 'The project you are looking for does not exist.',
    tech: '',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&h=300&fit=crop',
  }

  const youtubeUrl = project.youtube ? new URL(project.youtube) : null
  const youtubeVideoId = youtubeUrl && (
    youtubeUrl.searchParams.get('v') || youtubeUrl.pathname.split('/').filter(Boolean).at(-1)
  )

  const sections = [
    { id: 'overview', label: 'Overview' },
    ...(project.simulations ? [{ id: 'simulations', label: project.simulationsTitle || 'Simulations' }] : []),
    ...(project.contribution ? [{ id: 'contribution', label: 'My Role' }] : []),
    ...(project.prototypeImage ? [{ id: 'prototype', label: 'Helmet Prototype' }] : []),
    { id: 'features', label: project.featuresNavLabel || 'Features' },
    ...(project.datasets ? [{ id: 'datasets', label: 'Datasets' }] : []),
    { id: 'technology', label: 'Technology' },
    { id: 'outcomes', label: project.outcomesNavLabel || 'Outcomes' },
    ...(project.timeline ? [{ id: 'timeline', label: 'Timeline' }] : []),
    ...(project.youtube ? [{ id: 'video', label: 'Demo Video' }] : []),
  ]

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    }
  }

  React.useEffect(() => {
    const handleScroll = () => {
      const sectionIds = sections.map(section => section.id)
      for (let id of sectionIds) {
        const element = document.getElementById(id)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150 && rect.bottom > 150) {
            setActiveSection(id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [projectId])

  // Opening a project starts at its top, not at the homepage's scroll position.
  React.useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.title = `${project.title} - Marcos Gomez Villafañe`
  }, [projectId])

  return (
    <div className="project-detail">
      <Header />
      <div className="project-back"><Link to="/#projects">&#8592; All projects</Link></div>
      {/* Hero Section with Image */}
      <div className="project-hero">
        <img src={project.heroImage || project.image} alt={project.heroImageAlt || project.imageAlt || project.title} className="hero-image" />
        <div className="hero-overlay">
          {project.status && <Status>{project.status}</Status>}
          <h1><Title>{project.title}</Title></h1>
          <p className="hero-desc">{project.desc}</p>
          <p className="hero-tech"><strong>Technologies:</strong> {project.tech}</p>
          {project.coauthors && <p className="hero-coauthors"><strong>Coauthors:</strong> {project.coauthors}</p>}
          {project.team && (
            <p className="hero-team">
              <strong>Team:</strong>{' '}
              {project.team.map((member, index) => (
                <React.Fragment key={member.name}>
                  {index > 0 && ', '}
                  {member.url ? (
                    <a href={member.url} target="_blank" rel="noopener noreferrer">{member.name}</a>
                  ) : member.email ? (
                    <a href={`mailto:${member.email}`}>{member.name}</a>
                  ) : member.name}
                </React.Fragment>
              ))}
            </p>
          )}
          <div className="hero-actions">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn primary">
                Try the live demo
              </a>
            )}
            {project.website && (
              <a href={project.website} target="_blank" rel="noopener noreferrer" className={`btn${project.demo ? '' : ' primary'}`}>
                Visit the project website
              </a>
            )}
            {project.paper && (
              <a href={project.paper} target="_blank" rel="noopener noreferrer" className="btn">
                Read the paper (PDF)
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className={`btn${project.demo || project.website ? '' : ' primary'}`}>
                View on GitHub
              </a>
            )}
            {project.devpost && (
              <a href={project.devpost} target="_blank" rel="noopener noreferrer" className="btn">
                View on Devpost
              </a>
            )}
            {project.download && (
              <a href={project.download.url} download={project.download.filename} className="btn primary download-btn">
                {project.download.label}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Scrollable Sections with Side Navigation */}
      <div className="sections-wrapper">
        {/* Side Navigation */}
        <nav className="side-nav">
          <div className="nav-title">Sections</div>
          <ul className="nav-list">
            {sections.map(section => (
              <li key={section.id}>
                <button 
                  className={`nav-link ${activeSection === section.id ? 'active' : ''}`}
                  onClick={() => handleNavClick(section.id)}
                >
                  {section.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="max-width-container">
          {/* 3D Model Viewer Section - Only for Multistage Voltage Regulator */}
          {project.model3d && (
            <section id="model3d" className="detail-section">
              <h2>3D Model</h2>
              <div className="model-viewer-container">
                <Suspense fallback={<p>Loading 3D model...</p>}>
                    <ModelViewer url={project.download.url} />
                  </Suspense>
              </div>
            </section>
          )}
          {/* Overview Section */}
          <section id="overview" className="detail-section">
            <h2>Overview</h2>
            <p>{project.overview}</p>
            {project.highlights && (
              <dl className="project-highlights">
                {project.highlights.map(highlight => (
                  <div key={highlight.label}>
                    <dt>{highlight.label}</dt>
                    <dd>{highlight.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>

          {project.simulations && (
            <section id="simulations" className="detail-section">
              <h2>{project.simulationsTitle || 'Simulations'}</h2>
              {project.simulations.map(simulation => (
                <figure key={simulation.title} className={`simulation${simulation.narrow ? ' simulation-narrow' : ''}`}>
                  {simulation.video ? (
                    <video src={simulation.video} aria-label={simulation.alt} controls muted loop playsInline preload="metadata" />
                  ) : (
                    <picture>
                      {simulation.still && <source media="(prefers-reduced-motion: reduce)" srcSet={simulation.still} />}
                      <img src={simulation.image} alt={simulation.alt} loading="lazy" decoding="async" />
                    </picture>
                  )}
                  <figcaption><strong>{simulation.title}</strong> {simulation.caption}</figcaption>
                </figure>
              ))}
            </section>
          )}

          {project.contribution && (
            <section id="contribution" className="detail-section">
              <h2>My Role</h2>
              <ul>
                {project.contribution.map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>
          )}

          {project.prototypeImage && (
            <section id="prototype" className="detail-section">
              <h2>Helmet Prototype</h2>
              <figure className="prototype-photo">
                <img src={project.prototypeImage} alt={project.prototypeImageAlt} loading="lazy" decoding="async" width="430" height="573" />
                <figcaption>The {project.title} prototype built at Cal Hacks 13.0.</figcaption>
              </figure>
            </section>
          )}
          
          {/* Features Section */}
          <section id="features" className="detail-section">
            <h2>{project.featuresTitle || 'Key Features'}</h2>
            <ul>
              {project.features && project.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </section>

          {project.datasets && (
            <section id="datasets" className="detail-section">
              <h2>Research Datasets</h2>
              <div className="dataset-table-wrapper" role="region" aria-label="Research datasets" tabIndex={0}>
                <table className="dataset-table">
                  <caption>{project.datasetCaption}</caption>
                  <thead>
                    <tr><th scope="col">Dataset</th><th scope="col">Task</th><th scope="col">How we used it</th></tr>
                  </thead>
                  <tbody>
                    {project.datasets.map(dataset => (
                      <tr key={dataset.name}>
                        <th scope="row">{dataset.name}</th>
                        <td>{dataset.task}</td>
                        <td>{dataset.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {project.datasetNote && <p>{project.datasetNote}</p>}
            </section>
          )}

          {/* Technology Section */}
          <section id="technology" className="detail-section">
            <h2>Technology Stack</h2>
            <p><strong>Technologies Used:</strong> {project.tech}</p>
            <p>{project.technologyOverview || 'The project leverages carefully selected technologies and frameworks to ensure scalability, performance, and maintainability. Each technology was chosen to address specific requirements and optimize the solution for real-world deployment.'}</p>
          </section>

          {/* Outcomes Section */}
          <section id="outcomes" className="detail-section">
            <h2>{project.outcomesTitle || 'Results & Outcomes'}</h2>
            {project.outcomesIntro && <p>{project.outcomesIntro}</p>}
            {project.resultsTable && (
              <div className="dataset-table-wrapper" role="region" aria-label="Benchmark results" tabIndex={0}>
                <table className="dataset-table">
                  <caption>{project.resultsTable.caption}</caption>
                  <thead>
                    <tr>{project.resultsTable.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr>
                  </thead>
                  <tbody>
                    {project.resultsTable.rows.map(([name, ...values]) => (
                      <tr key={name}>
                        <th scope="row">{name}</th>
                        {values.map((value, idx) => <td key={idx}>{value}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <ul>
              {project.outcomes && project.outcomes.map((outcome, idx) => (
                <li key={idx}>{outcome}</li>
              ))}
            </ul>
          </section>

          {project.timeline && (
            <section id="timeline" className="detail-section">
              <h2>Tentative Timeline</h2>
              <p>Proposed milestones, subject to experiment results and team availability.</p>
              <dl className="project-timeline">
                {project.timeline.map(milestone => (
                  <div key={milestone.period}>
                    <dt>{milestone.period}</dt>
                    <dd>{milestone.task}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          
          {/* YouTube demo */}
          {project.youtube && (
            <section id="video" className="detail-section">
              <h2>Demo Video</h2>
              <div className={`video-container${youtubeUrl.pathname.startsWith('/shorts/') ? ' video-short' : ''}`}>
                <iframe
                  width="100%"
                  loading="lazy"
                  src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                  title={`${project.title} demo`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <a href={project.youtube} target="_blank" rel="noopener noreferrer" className="btn">Watch on YouTube</a>
            </section>
          )}

          
        </div>
      </div>
    </div>
  )
}
