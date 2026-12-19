import React, { useEffect, useRef } from 'react'

// A section heading that slides up once, when it first comes into view.
export default function RisingTitle({ children }){
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('in')
      observer.disconnect()
    }, { threshold: 0.25 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return <h2 className="rise" ref={ref}><span>{children}</span></h2>
}
