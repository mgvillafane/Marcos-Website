import React, { useEffect, useRef } from 'react'
import { onFirstView } from './motion.js'

// A section heading that slides up once, when it first comes into view.
export default function RisingTitle({ children }){
  const ref = useRef(null)
  useEffect(() => onFirstView(ref.current, 0.25), [])
  return <h2 className="rise" ref={ref}><span>{children}</span></h2>
}
