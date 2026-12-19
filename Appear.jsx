import React, { useEffect, useRef } from 'react'
import { onFirstView } from './motion.js'

// Fades and lifts its content in, once, when it first scrolls into view.
export default function Appear({ as: Tag = 'div', className = '', skip = false, ...props }){
  const ref = useRef(null)
  useEffect(() => {
    if (skip) return
    // Cards in one row follow each other from left to right.
    ref.current.style.setProperty('--wait', `${Math.round(ref.current.getBoundingClientRect().left / window.innerWidth * 260)}ms`)
    return onFirstView(ref.current, 0.12)
  }, [])
  return <Tag ref={ref} className={`${className} appear${skip ? ' in' : ''}`.trim()} {...props} />
}
