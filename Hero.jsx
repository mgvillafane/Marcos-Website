import React, { useEffect, useRef, useState } from 'react'
import { reducedMotion } from './motion.js'

const endings = ['move precisely.', 'share the road.', 'see the world.']

function TypedEnding(){
  const [text, setText] = useState(() => reducedMotion() ? endings[0] : '')

  useEffect(() => {
    if (reducedMotion()) return
    let line = 0, length = 0, step = 1, timer
    const type = () => {
      length += step
      setText(endings[line].slice(0, length))
      let wait = step > 0 ? 62 : 28
      if (step > 0 && length === endings[line].length) { step = -1; wait = 2100 }
      else if (length === 0) { step = 1; line = (line + 1) % endings.length; wait = 350 }
      timer = setTimeout(type, wait)
    }
    timer = setTimeout(type, 1100)
    return () => clearTimeout(timer)
  }, [])

  return <><b>{text}</b><i className="caret" /></>
}

export default function Hero(){
  const hero = useRef(null), stage = useRef(null), copy = useRef(null), probe = useRef(null)

  // The text shows at once; the robot loads after it.
  useEffect(() => {
    let dispose, cancelled = false
    import('./src/robot/armScene.js').then(({ default: createArm }) => {
      if (!cancelled) dispose = createArm(stage.current, { hero: hero.current, copy: copy.current, probe: probe.current })
    }).catch(error => console.error('Robot arm unavailable', error))
    return () => { cancelled = true; dispose?.() }
  }, [])

  return (
    <section id="hero" ref={hero}>
      <div className="probe" ref={probe} />
      <div className="stage" ref={stage} aria-hidden="true" />
      <div className="hero-copy" ref={copy} data-read="">
        <h1>Marcos<br />Gómez<br />Villafañe</h1>
        <p className="say">
          <span className="sr-only">I teach robots to move precisely, share the road and see the world.</span>
          <span aria-hidden="true">I teach robots to <TypedEnding /></span>
        </p>
        <div className="hero-buttons">
          <a className="btn primary" href="#projects">Projects</a>
          <a className="btn" href="#contact">Contact</a>
        </div>
      </div>
    </section>
  )
}
