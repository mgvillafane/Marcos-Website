import { flushSync } from 'react-dom'

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Runs a state update as an animated page transition where the browser supports it.
export function transition(update){
  if (!document.startViewTransition || reducedMotion()) {
    flushSync(update)
    return Promise.resolve()
  }
  return document.startViewTransition(() => flushSync(update)).finished.catch(() => {})
}

// Adds the class "in" the first time the element scrolls into view. Returns a cleanup function.
export function onFirstView(element, threshold){
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    element.classList.add('in')
    observer.disconnect()
  }, { threshold })
  observer.observe(element)
  return () => observer.disconnect()
}
