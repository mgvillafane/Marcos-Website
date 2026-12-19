import React, { useEffect, useState } from 'react'
import { reducedMotion } from './motion.js'

const lines = ['Marcos', 'Gomez', 'Villafañe']
const length = lines.join('').length

// The name, typed one letter at a time. Untyped letters keep their space, so nothing moves.
export default function TypedName({ onDone }){
  const [typed, setTyped] = useState(() => reducedMotion() ? length : 0)

  useEffect(() => {
    if (typed === length) return onDone()
    const newLine = typed === lines[0].length || typed === lines[0].length + lines[1].length
    const timer = setTimeout(() => setTyped(typed + 1), typed === 0 ? 700 : newLine ? 260 : 75 + Math.random() * 70)
    return () => clearTimeout(timer)
  }, [typed])

  let start = 0
  return (
    <h1>
      <span className="sr-only">Marcos Gomez Villafañe</span>
      <span aria-hidden="true">
        {lines.map(line => {
          const count = Math.max(0, Math.min(line.length, typed - start))
          const here = typed >= start && (typed < start + line.length || (typed === length && start + line.length === length))
          start += line.length
          return (
            <span className="typed-line" key={line}>
              {line.slice(0, count)}
              {here && <i className={`caret${typed === 0 || typed === length ? ' waiting' : ''}`} />}
              <span className="untyped">{line.slice(count)}</span>
            </span>
          )
        })}
      </span>
    </h1>
  )
}
