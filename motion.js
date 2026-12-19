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
