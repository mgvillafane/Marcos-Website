import React from 'react'
import signature from './src/data/signature.json'

const SECONDS = 2.6, START = 0.25, LIFT = 0.025 // LIFT: the pause when the pen moves to the next stroke
const total = signature.strokes.reduce((sum, [, length]) => sum + length, 0)
let time = START
const strokes = signature.strokes.map(([d, length]) => {
  const duration = (SECONDS * length) / total, delay = time
  time += duration + LIFT
  return { d, style: { animationDuration: `${duration}s`, animationDelay: `${delay}s` } }
})

// When the last stroke is done, so what follows can wait for it.
export const SIGNED_AT = time

// The name, drawn stroke by stroke like handwriting. Letter shapes traced from the Oooh Baby font (OFL).
export default function Signature(){
  return (
    <svg className="signature" viewBox={signature.viewBox} aria-hidden="true">
      {strokes.map(({ d, style }, index) => <path key={index} d={d} pathLength="1" style={style} />)}
    </svg>
  )
}
