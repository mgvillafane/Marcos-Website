import React, { useEffect, useRef } from 'react'
import Signature, { SIGNED_AT } from './Signature.jsx'

// The intro. The robot stays behind it and behind `children` (the About section), then scrolls away.
export default function Hero({ children }){
  const intro = useRef(null), stage = useRef(null), probe = useRef(null)

  // The text shows at once; the robot loads after it.
  useEffect(() => {
    let dispose, cancelled = false
    import('./src/robot/armScene.js').then(({ default: createArm }) => {
      if (!cancelled) dispose = createArm(stage.current, { area: intro.current, probe: probe.current })
    }).catch(error => console.error('Robot arm unavailable', error))
    return () => { cancelled = true; dispose?.() }
  }, [])

  return (
    <div className="intro" ref={intro}>
      <div className="probe" ref={probe} />
      <div className="backdrop" aria-hidden="true"><div className="stage" ref={stage} /></div>
      <section id="hero">
        <div className="hero-copy" data-read="">
          <h1><span className="sr-only">Marcos Gómez Villafañe</span><Signature /></h1>
          <div className="hero-buttons" style={{ '--after': `${SIGNED_AT}s` }}>
            <a className="btn primary" href="#projects">Projects</a>
            <a className="btn" href="#contact">Contact</a>
          </div>
        </div>
      </section>
      {children}
    </div>
  )
}
