import React, { useEffect, useRef } from 'react'
import { reducedMotion } from './motion.js'

const STEP = 4 // px between the samples the car follows

// Where the road goes, in px. It keeps to the empty areas beside and between the texts.
function route(box){
  const top = box.getBoundingClientRect().top, width = box.clientWidth
  const at = (selector, edge) => box.querySelector(selector).getBoundingClientRect()[edge] - top
  const title = at('.publication', 'top'), rows = at('.awards', 'top'), end = at('.awards', 'bottom'), contact = at('#contact h2', 'top'), bottom = at('.social', 'bottom')
  const gap = (end + contact) / 2, height = bottom - contact
  if (width < 820) return [
    [width + 60, title - 100], [width * 0.8, title - 20], [width * 0.82, rows - 30], [width * 0.3, rows + 10], [width * 0.16, (rows + end) / 2 - 30],
    [width * 0.72, (rows + end) / 2 + 40], [width * 0.86, end - 20], [width * 0.5, gap], [width * 0.2, contact + height * 0.25],
    [width * 0.6, contact + height * 0.6], [width * 0.84, contact + height * 0.85], [width + 60, bottom + 30],
  ]
  return [
    [width + 70, title - 70], [width * 0.86, title - 50], [width * 0.74, title + 30], [width * 0.8, rows - 70], [width * 0.93, rows - 40],
    [width - 34, (rows + end) / 2], [width * 0.92, gap - 50], [width * 0.65, gap - 44], [width * 0.36, gap - 44], [width * 0.36 - 44, gap], [width * 0.36, gap + 44], [width * 0.52, gap + 58],
    [width * 0.63, contact + height * 0.16], [width * 0.66, contact + height * 0.62], [width * 0.76, contact + height * 0.86],
    [width * 0.86, contact + height * 0.5], [width * 0.92, contact + height * 0.3], [width + 70, contact + height * 0.34],
  ]
}

// A smooth curve through the points.
function curve(points){
  const p = [points[0], ...points, points.at(-1)]
  let d = `M${points[0]}`
  for (let i = 1; i < p.length - 2; i++) {
    const c = [0, 1].map(k => p[i][k] + (p[i + 1][k] - p[i - 1][k]) / 6), e = [0, 1].map(k => p[i + 1][k] - (p[i + 2][k] - p[i][k]) / 6)
    d += `C${c} ${e} ${p[i + 1]}`
  }
  return d
}

// A faint road behind its sections, with one car that slows down in the bends.
export default function Road({ children }){
  const box = useRef(null), svg = useRef(null)

  useEffect(() => {
    const lines = svg.current.querySelectorAll('.road path'), trail = svg.current.querySelector('.trail')
    const car = svg.current.querySelector('.car'), still = reducedMotion()
    let samples = [], limits = [], position = 0, speed = 0, frame = 0, last = 0, visible = false, size = ''

    function draw(){
      const i = Math.min(samples.length - 2, Math.floor(position / STEP)), part = position / STEP - i
      const a = samples[i], b = samples[i + 1]
      car.setAttribute('transform', `translate(${a.x + (b.x - a.x) * part} ${a.y + (b.y - a.y) * part}) rotate(${a.angle + (b.angle - a.angle) * part})`)
      const tail = Math.min(position, speed * 1.1)
      trail.setAttribute('stroke-dasharray', `0 ${position - tail} ${tail} 99999`)
    }

    function layout(){
      if (!box.current) return // a last resize can arrive while the page is closing
      const now = `${box.current.clientWidth} ${box.current.clientHeight}`
      if (now === size) return
      size = now
      svg.current.setAttribute('viewBox', `0 0 ${now}`)
      const d = curve(route(box.current)), share = samples.length ? position / (samples.length * STEP) : 0
      for (const line of [...lines, trail]) line.setAttribute('d', d)
      const length = lines[0].getTotalLength(), count = Math.floor(length / STEP)
      samples = Array.from({ length: count }, (_, i) => lines[0].getPointAtLength(i * STEP))
        .map(({ x, y }) => ({ x, y }))
      let turn = 0
      samples.forEach((point, i) => {
        const from = samples[Math.max(0, i - 2)], to = samples[Math.min(count - 1, i + 2)]
        let angle = Math.atan2(to.y - from.y, to.x - from.x) * 180 / Math.PI + turn
        // Keep the angle continuous, so the car never spins the long way round.
        while (i && angle - samples[i - 1].angle > 180) { angle -= 360; turn -= 360 }
        while (i && angle - samples[i - 1].angle < -180) { angle += 360; turn += 360 }
        point.angle = angle
      })
      // Bends set the speed limit; going backwards lets the car brake before them.
      limits = samples.map((point, i) => {
        const bend = Math.abs(samples[Math.min(count - 1, i + 6)].angle - samples[Math.max(0, i - 6)].angle)
        return 190 / (1 + bend / 14) + 45
      })
      for (let i = count - 2; i >= 0; i--) limits[i] = Math.min(limits[i], Math.sqrt(limits[i + 1] ** 2 + 2 * 130 * STEP))
      position = still ? length * 0.8 : share * count * STEP
      draw()
    }

    function drive(now){
      frame = requestAnimationFrame(drive)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const limit = limits[Math.min(limits.length - 1, Math.floor(position / STEP))]
      car.classList.toggle('braking', speed > limit + 1)
      speed = speed > limit ? Math.max(limit, speed - 170 * dt) : Math.min(limit, speed + 90 * dt)
      position += speed * dt
      if (position > (samples.length - 2) * STEP) position = 0 // both ends are off screen
      draw()
    }

    const resize = new ResizeObserver(layout)
    resize.observe(box.current)
    const view = new IntersectionObserver(([entry]) => {
      if (still || entry.isIntersecting === visible) return
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (visible) { last = performance.now(); frame = requestAnimationFrame(drive) }
    })
    view.observe(box.current)
    return () => { cancelAnimationFrame(frame); resize.disconnect(); view.disconnect() }
  }, [])

  return (
    <div className="drive" ref={box}>
      <svg className="scenery" ref={svg} aria-hidden="true">
        <defs>
          <linearGradient id="beam"><stop offset="0" stopColor="var(--beam)" stopOpacity=".5" /><stop offset="1" stopColor="var(--beam)" stopOpacity="0" /></linearGradient>
        </defs>
        <g className="road"><path className="edge" /><path className="asphalt" /><path className="dashes" /></g>
        <path className="trail" />
        <g className="car">
          <path d="M18 -7L118 -34V16L18 -3ZM18 3L118 -16V34L18 7Z" fill="url(#beam)" />
          <rect className="body" x="-20" y="-10" width="40" height="20" rx="6" />
          <path className="glass" d="M3 -7.5q7 1 8 2v11q-1 1-8 2q1.500-7.500 0-15zM-12 -7q-4 7 0 14l5-1.500v-11z" />
          <path className="lamps" d="M18.500 -7.500v4M18.500 3.500v4" />
          <path className="brakes" d="M-19 -7.500v4M-19 3.500v4" />
        </g>
      </svg>
      {children}
    </div>
  )
}
