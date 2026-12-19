import * as THREE from 'three'
import { Line2 } from 'three/examples/jsm/lines/Line2.js'
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js'
import manifest from './manifest.json'
import modelUrl from './robot.bin?url'
import { Arm, LINKS, BASE_QUAT, TOOL, FRONT, clampTarget } from './kinematics.js'

// A UR arm with a Hand-E gripper that follows the cursor inside `stage`, while `area` is on screen.
// It makes way for the text (elements marked data-read) and steps back once the visitor scrolls.
// Returns a function that stops it and frees the GPU memory.
export default function createArm(stage, { area, probe }) {
  const stop = new AbortController(),
    on = (n, f, o) => addEventListener(n, f, { ...o, signal: stop.signal })
  let dead = false,
    frame = 0

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const canvas = stage.appendChild(document.createElement('canvas')),
    root = document.documentElement,
    light = () => root.dataset.theme == 'light'
  const THEME = {
    dark: {
      bg: 0x0b0c0e,
      env: 0x08090b,
      ei: 0.75,
      key: 2.2,
      rim: 2.4,
      shadow: 0.6,
      floor: 0.9,
      pool: [150, 175, 200, 0.2],
      trail: 0x8cc8ee,
      exp: 1.05,
    },
    light: {
      bg: 0xf1f4f6,
      env: 0xaeb6be,
      ei: 0.8,
      key: 2.5,
      rim: 1.2,
      shadow: 0.26,
      floor: 0.86,
      pool: [255, 255, 255, 0.95],
      trail: 0x2b8fcb,
      exp: 1,
    },
  }
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  const scene = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(28, 1, 0.1, 60)
  cam.up.set(0, 0, 1)

  // studio: soft boxes around a room, used only for reflections
  const studio = (bg) => {
    const env = new THREE.Scene()
    env.background = new THREE.Color(bg)
    const box = (w, h, x, y, z, c, i) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide }),
      )
      m.position.set(x, y, z)
      m.up.set(0, 0, 1)
      m.lookAt(0, 0, 0.5)
      env.add(m)
    }
    box(3, 3, -2, -2.5, 4.5, 0xfff4e6, 9)
    box(1, 5, 4.5, 1, 2, 0xbfdcff, 9)
    box(0.7, 4, -4.5, 0.5, 1.5, 0xffffff, 5)
    box(6, 1, 0, -5, 0.6, 0xdfe8f5, 0.8)
    const g = new THREE.PMREMGenerator(renderer),
      t = g.fromScene(env, 0.03).texture
    g.dispose()
    return t
  }
  const key = new THREE.DirectionalLight(0xfff1e0, 2.2)
  key.position.set(-1.6, -2.2, 3.2)
  key.target.position.set(-0.2, -0.2, 0.4)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, { left: -1.3, right: 1.3, top: 1.3, bottom: -1.3, near: 0.5, far: 7 })
  key.shadow.bias = -0.0004
  key.shadow.normalBias = 0.004
  key.shadow.radius = 5
  const rim = new THREE.DirectionalLight(0xa8d2ff, 2.4)
  rim.position.set(1.8, 2.2, 1.6)
  scene.add(key, key.target, rim)

  const mats = {
    gray: new THREE.MeshPhysicalMaterial({
      color: 0xc9ccd0,
      metalness: 0.3,
      roughness: 0.36,
      clearcoat: 0.25,
      clearcoatRoughness: 0.3,
    }),
    joint: new THREE.MeshStandardMaterial({ color: 0x686d73, metalness: 0.75, roughness: 0.42 }),
    black: new THREE.MeshStandardMaterial({ color: 0x0e0f11, metalness: 0.1, roughness: 0.5 }),
    blue: new THREE.MeshPhysicalMaterial({ color: 0x5ea9d8, roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
    grip: new THREE.MeshStandardMaterial({ color: 0x3a3e43, metalness: 0.6, roughness: 0.4 }),
    finger: new THREE.MeshStandardMaterial({ color: 0xb4b8bd, metalness: 0.9, roughness: 0.32 }),
  }
  const PARTS = {
    base: { base_0: 'black', base_1: 'joint' },
    shoulder: { shoulder_0: 'blue', shoulder_1: 'black', shoulder_2: 'joint' },
    upperarm: { upperarm_0: 'gray', upperarm_1: 'black', upperarm_2: 'joint', upperarm_3: 'blue' },
    forearm: { forearm_0: 'blue', forearm_1: 'gray', forearm_2: 'black', forearm_3: 'joint' },
    wrist1: { wrist1_0: 'black', wrist1_1: 'blue', wrist1_2: 'joint' },
    wrist2: { wrist2_0: 'black', wrist2_1: 'blue', wrist2_2: 'joint' },
    wrist3: { wrist3: 'gray' },
  }
  const Q = (q) => new THREE.Quaternion(q[1], q[2], q[3], q[0])
  function build(geo, real) {
    const root = new THREE.Group(),
      put = (g, n, m) => {
        const x = new THREE.Mesh(geo[n], mats[m])
        x.castShadow = x.receiveShadow = real
        g.add(x)
        return x
      }
    let cur = new THREE.Group()
    cur.quaternion.copy(Q(BASE_QUAT))
    root.add(cur)
    const fill = (g, n) => Object.entries(PARTS[n]).forEach(([a, m]) => put(g, a, m))
    fill(cur, 'base')
    const joints = LINKS.map((l) => {
      const f = new THREE.Group()
      f.position.set(...l.pos)
      f.quaternion.copy(Q(l.quat))
      const r = new THREE.Group()
      f.add(r)
      cur.add(f)
      fill(r, l.name)
      cur = r
      return { r, a: new THREE.Vector3(...l.axis) }
    })
    const tool = new THREE.Group()
    tool.position.set(...TOOL.pos)
    tool.quaternion.copy(Q(TOOL.quat))
    cur.add(tool)
    put(tool, 'coupler', 'grip')
    put(tool, 'hande', 'grip')
    const L = put(tool, 'finger_2', 'finger'),
      R = put(tool, 'finger_1', 'finger')
    L.position.z = R.position.z = 0.099
    return {
      root,
      set(q, c) {
        joints.forEach((j, i) => j.r.quaternion.setFromAxisAngle(j.a, q[i]))
        L.position.x = c * 0.025
        R.position.x = -c * 0.025
      },
    }
  }

  // floor: a faint mirror image under a nearly opaque dark plane, a pool of light, and the shadow
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 60),
    new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false }),
  )
  floor.renderOrder = 1
  const pc = document.createElement('canvas')
  pc.width = pc.height = 256
  const pt = new THREE.CanvasTexture(pc)
  pt.colorSpace = THREE.SRGBColorSpace
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 4.4),
    new THREE.MeshBasicMaterial({ map: pt, transparent: true, toneMapped: false, depthWrite: false }),
  )
  pool.position.set(-0.2, -0.1, 0.001)
  pool.renderOrder = 2
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShadowMaterial({ opacity: 0.6, depthWrite: false }))
  shade.position.z = 0.002
  shade.receiveShadow = true
  shade.renderOrder = 3
  scene.add(floor, pool, shade)

  // the path the fingertips just took
  const N = 70,
    trail = []
  const tg = new LineGeometry(),
    tm = new LineMaterial({
      linewidth: 2,
      vertexColors: true,
      transparent: true,
      toneMapped: false,
      blending: THREE.AdditiveBlending,
      blendSrc: THREE.ZeroFactor,
      blendDst: THREE.SrcColorFactor,
      depthWrite: false,
    })
  const tl = new Line2(tg, tm)
  tl.frustumCulled = false
  tl.renderOrder = 4
  const tp = new Float32Array(N * 3)
  tg.setPositions(tp)
  scene.add(tl)
  const envs = {}
  function paint() {
    const n = light() ? 'light' : 'dark',
      t = THEME[n],
      c = new THREE.Color(t.trail),
      w = light()
    renderer.setClearColor(t.bg)
    renderer.toneMappingExposure = t.exp
    scene.environment = envs[n] ||= studio(t.env)
    scene.environmentIntensity = t.ei
    key.intensity = t.key
    rim.intensity = t.rim
    shade.material.opacity = t.shadow
    floor.material.color.set(t.bg)
    floor.material.opacity = t.floor
    const x = pc.getContext('2d'),
      g = x.createRadialGradient(128, 128, 0, 128, 128, 128),
      [R, G, B, A] = t.pool
    g.addColorStop(0, `rgba(${R},${G},${B},${A})`)
    g.addColorStop(0.45, `rgba(${R},${G},${B},${A * 0.4})`)
    g.addColorStop(1, `rgba(${R},${G},${B},0)`)
    x.clearRect(0, 0, 256, 256)
    x.fillStyle = g
    x.fillRect(0, 0, 256, 256)
    pt.needsUpdate = true
    // dark: light added to the scene; light: ink multiplied over it
    const tc = []
    for (let i = 0; i < N; i++) {
      const k = (i / (N - 1)) ** 2 * 0.9
      for (const v of [c.r, c.g, c.b]) tc.push(w ? 1 + (v - 1) * k : v * k)
    }
    tg.setColors(tc)
    tm.blending = w ? THREE.CustomBlending : THREE.AdditiveBlending
    tm.needsUpdate = true
    if (reduce && robot) draw()
  }

  const arm = new Arm()
  let robot,
    mirror,
    W = 1,
    H = 1,
    phone = false,
    baseX = 0.76,
    back = 0
  const texts = [...area.querySelectorAll('[data-read]')]
  let text = texts[0].getBoundingClientRect()
  function resize() {
    W = innerWidth
    H = probe.offsetHeight || innerHeight
    phone = W < 820
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, phone ? 1.75 : 2))
    renderer.setSize(W, H, false)
    tm.resolution.set(W, H)
    cam.aspect = W / H
    cam.position.set(-0.25, phone ? -3.9 : -2.8, 0.82)
    cam.lookAt(0, 0, 0.5)
    baseX = phone ? 0.74 : Math.min(0.8, 0.74 + Math.max(0, (W - 1280) / 8000))
    place()
    if (reduce && robot) draw()
  }
  // After the first screen the arm moves aside and dims, so the text in front stays easy to read.
  function place() {
    back = Math.min(1, Math.max(0, scrollY / (H * 0.8)))
    text = texts.map((t) => t.getBoundingClientRect()).sort((a, b) => Math.abs(a.top + a.bottom - H) - Math.abs(b.top + b.bottom - H))[0]
    const x = baseX + (phone ? 0 : 0.09 * back)
    cam.setViewOffset(W, H, -(x - 0.5) * W, -(phone ? 0.235 : 0.04) * H, W, H)
    cam.updateProjectionMatrix()
    canvas.style.opacity = 1 - back * (phone ? 0.84 : 0.4)
  }
  on('resize', resize)
  on(
    'scroll',
    () => {
      if (!visible) return
      place()
      if (reduce && robot) draw()
    },
    { passive: true },
  )
  const ray = new THREE.Raycaster(),
    plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -FRONT),
    hit = new THREE.Vector3(),
    nd = new THREE.Vector2()
  const toWorld = (x, y) => {
    nd.set((x / W) * 2 - 1, 1 - (y / H) * 2)
    ray.setFromCamera(nd, cam)
    return ray.ray.intersectPlane(plane, hit) ? [hit.x, FRONT, hit.z] : null
  }

  let px = null,
    py = 0,
    last = -1e9,
    over = false,
    shut = 0,
    close = 0
  const seen = (x, y, t) => {
    px = x
    py = y
    last = performance.now()
    over = !!(t && t.closest && t.closest('[data-read]'))
  }
  on(
    'pointermove',
    (e) => {
      if (e.pointerType != 'touch') seen(e.clientX, e.clientY, e.target)
    },
    { passive: true },
  )
  for (const n of ['touchstart', 'touchmove'])
    on(
      n,
      (e) => {
        const t = e.touches[0]
        seen(t.clientX, t.clientY, e.target)
      },
      { passive: true },
    )
  on('click', (e) => {
    if (area.contains(e.target) && !e.target.closest('a,button')) shut = shut ? 0 : 1
  })

  let visible = true
  const seenIO = new IntersectionObserver((e) => {
    visible = e[0].isIntersecting
  })
  seenIO.observe(area)
  const themeMO = new MutationObserver(() => {
    if (robot) paint()
  })
  themeMO.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
  function goal(now) {
    if (px !== null && now - last < 3500) {
      const top = canvas.getBoundingClientRect().top,
        lim = phone ? W * 0.16 : over ? text.right + 36 : W * 0.36
      return { t: toWorld(Math.max(lim, px), Math.max(phone ? H * 0.36 : 0, py - top)), g: over ? 0.3 : 1 }
    }
    const s = (now / 1000) * 0.75
    // idle: draw a slow figure eight, clear of the text
    const edge = phone ? null : toWorld(text.right + 40, H / 2),
      r = 0.17 - 0.09 * back
    return { t: [Math.max(-0.5, edge ? edge[0] + r : -1) + r * Math.sin(s), FRONT, 0.6 + 0.15 * Math.sin(2 * s)], g: 0.55 }
  }
  function tick(now, dt) {
    const g = goal(now)
    let t = g.t || [-0.5, FRONT, 0.6]
    t[0] = Math.min(0.2, t[0])
    const s = clampTarget(t)
    const k = arm.step(t, [s[0] * 0.9 - 0.25, s[1] * 0.9, (s[2] - 0.45) * 0.7 - 0.12], dt, g.g)
    close += (shut - close) * (1 - Math.exp(-dt * 9))
    trail.push(k.tcp)
    while (trail.length > N) trail.shift()
  }
  function draw() {
    robot.set(arm.q, close)
    mirror.set(arm.q, close)
    if (trail.length) {
      for (let i = 0; i < N; i++) {
        const p = trail[Math.max(0, i - (N - trail.length))]
        tp.set(p, i * 3)
      }
      tg.setPositions(tp)
    }
    renderer.render(scene, cam)
  }
  let prev = 0,
    acc = 0
  function loop(now) {
    frame = requestAnimationFrame(loop)
    if (document.hidden || !visible) {
      prev = now
      return
    }
    acc = Math.min(0.1, acc + (now - prev) / 1000)
    prev = now
    let n = 0
    while (acc >= 1 / 120 && n++ < 12) {
      tick(now, 1 / 120)
      acc -= 1 / 120
    }
    draw()
  }

  async function start() {
    const buf = await (await fetch(modelUrl, { signal: stop.signal })).arrayBuffer(),
      geo = {}
    if (dead) return
    for (const m of manifest) {
      const g = new THREE.BufferGeometry(),
        q = new Uint16Array(buf, m.p, m.v * 3),
        p = new Float32Array(m.v * 3)
      for (let i = 0; i < p.length; i++) p[i] = q[i] * m.sc + m.lo[i % 3]
      g.setAttribute('position', new THREE.BufferAttribute(p, 3))
      g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(buf, m.n, m.v * 3), 3, true))
      g.setIndex(new THREE.BufferAttribute(new (m.big ? Uint32Array : Uint16Array)(buf, m.x, m.i), 1))
      geo[m.name] = g
    }
    robot = build(geo, true)
    mirror = build(geo, false)
    mirror.root.scale.z = -1
    scene.add(robot.root, mirror.root)
    paint()
    resize()
    for (let i = 0; i < 240; i++) arm.step([-0.5, FRONT, 0.6], [-0.7, -0.4, 0], 1 / 60)
    trail.length = 0
    stage.classList.add('on')
    if (reduce) draw()
    else
      frame = requestAnimationFrame((t) => {
        prev = t
        loop(t)
      })
  }
  resize()
  start().catch((e) => {
    if (!dead) console.error('Robot arm failed to load', e)
  })
  return () => {
    dead = true
    stop.abort()
    cancelAnimationFrame(frame)
    seenIO.disconnect()
    themeMO.disconnect()
    scene.traverse((o) => {
      o.geometry?.dispose()
      o.material?.dispose?.()
    })
    Object.values(envs).forEach((t) => t.dispose())
    pt.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
    stage.classList.remove('on')
  }
}
