// UR7e kinematics and a velocity controller. Robot frame: metres, z up.
const h = Math.SQRT1_2
export const LINKS = [
  { name: 'shoulder', pos: [0, 0, 0.163], quat: [1, 0, 0, 0], axis: [0, 0, 1] },
  { name: 'upperarm', pos: [0, 0.138, 0], quat: [h, 0, h, 0], axis: [0, 1, 0] },
  { name: 'forearm', pos: [0, -0.131, 0.425], quat: [1, 0, 0, 0], axis: [0, 1, 0] },
  { name: 'wrist1', pos: [0, 0, 0.392], quat: [h, 0, h, 0], axis: [0, 1, 0] },
  { name: 'wrist2', pos: [0, 0.127, 0], quat: [1, 0, 0, 0], axis: [0, 0, 1] },
  { name: 'wrist3', pos: [0, 0, 0.1], quat: [1, 0, 0, 0], axis: [0, 1, 0] },
]
export const BASE_QUAT = [0, 0, 0, -1],
  TOOL = { pos: [0, 0.1, 0], quat: [-h, h, 0, 0] },
  TCP = 0.135
export const mul = (a, b) => [
  a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
  a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
  a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
  a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0],
]
export const rot = (q, v) => {
  const [w, x, y, z] = q,
    tx = 2 * (y * v[2] - z * v[1]),
    ty = 2 * (z * v[0] - x * v[2]),
    tz = 2 * (x * v[1] - y * v[0])
  return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx]
}
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
export const norm = (a) => {
  const l = Math.hypot(...a) || 1
  return a.map((x) => x / l)
}
const axq = (a, t) => {
  const s = Math.sin(t / 2)
  return [Math.cos(t / 2), a[0] * s, a[1] * s, a[2] * s]
}
export function fk(q) {
  let p = [0, 0, 0],
    Q = BASE_QUAT
  const f = []
  LINKS.forEach((l, i) => {
    p = add(p, rot(Q, l.pos))
    Q = mul(Q, l.quat)
    const ax = rot(Q, l.axis)
    Q = mul(Q, axq(l.axis, q[i]))
    f.push({ p, Q, ax })
  })
  const tp = add(p, rot(Q, TOOL.pos)),
    tQ = mul(Q, TOOL.quat),
    dir = rot(tQ, [0, 0, 1])
  return {
    f,
    tool: tp,
    toolQ: tQ,
    dir,
    tcp: add(
      tp,
      dir.map((x) => x * TCP),
    ),
  }
}
export const REST = [0.46, -1.45, 1.45, 0.1, 1.56, 0]
export const FRONT = -0.45 // the arm works in a vertical plane this far in front of its base
export function clampTarget(t) {
  let [x, y, z] = t
  z = Math.max(0.2, z)
  let d = sub([x, y, z], [0, 0, 0.163]),
    l = Math.hypot(...d)
  const R = 0.94
  if (l > R) {
    d = d.map((v) => (v * R) / l)
    ;[x, y, z] = add(d, [0, 0, 0.163])
    z = Math.max(0.2, z)
  }
  const r = Math.hypot(x, y)
  if (r < 0.42) {
    x *= 0.42 / r
    y *= 0.42 / r
  }
  return [x, y, z]
}
const VMAX = [2.4, 2.0, 2.4, 3, 3, 3],
  LIM = [
    [-0.5, 3.6],
    [-2.75, -0.2],
    [0.35, 2.65],
    [-2.2, 2.4],
    [0.25, 2.95],
    [-3.1, 3.1],
  ],
  PW = [0, 0.05, 0.05, 0.04, 0.06, 0.05]
function solve(A, b) {
  const n = b.length
  for (let i = 0; i < n; i++) {
    let m = i
    for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[m][i])) m = r
    ;[A[i], A[m]] = [A[m], A[i]]
    ;[b[i], b[m]] = [b[m], b[i]]
    for (let r = i + 1; r < n; r++) {
      const k = A[r][i] / A[i][i]
      for (let c = i; c < n; c++) A[r][c] -= k * A[i][c]
      b[r] -= k * b[i]
    }
  }
  for (let i = n - 1; i >= 0; i--) {
    for (let c = i + 1; c < n; c++) b[i] -= A[i][c] * b[c]
    b[i] /= A[i][i]
  }
  return b
}
export class Arm {
  constructor(q = REST) {
    this.q = [...q]
    this.v = q.map(() => 0)
    const k = fk(this.q)
    this.s = [...k.tcp]
    this.sv = [0, 0, 0]
  }
  // target: where the fingertips should go; aim: where the gripper should point; gain 0..1 slows it
  step(target, aim, dt, gain = 1) {
    const T = clampTarget(target),
      w = 1.2 + 5 * gain
    for (let i = 0; i < 3; i++) {
      const a = w * w * (T[i] - this.s[i]) - 2 * w * this.sv[i]
      this.sv[i] += a * dt
    }
    const sp = Math.hypot(...this.sv),
      cap = 1.5
    if (sp > cap) this.sv = this.sv.map((x) => (x * cap) / sp)
    this.s = clampTarget(
      add(
        this.s,
        this.sv.map((x) => x * dt),
      ),
    )
    const k = fk(this.q),
      ep = sub(this.s, k.tcp).map((x, i) => x * 9 + this.sv[i] * 0.8),
      er = cross(k.dir, norm(aim)).map((x) => x * 4)
    const J = k.f.map((f) => [...cross(f.ax, sub(k.tcp, f.p)), ...f.ax]),
      wr = 0.16
    const A = [],
      b = []
    for (let i = 0; i < 6; i++) {
      A.push([])
      let s = 0
      // rotation about the gripper's own axis is left free
      const Ji = J[i],
        ri = Ji.slice(3),
        di = ri[0] * k.dir[0] + ri[1] * k.dir[1] + ri[2] * k.dir[2],
        pi = ri.map((x, n) => x - di * k.dir[n])
      for (let j = 0; j < 6; j++) {
        const Jj = J[j],
          rj = Jj.slice(3)
        A[i][j] =
          Ji[0] * Jj[0] +
          Ji[1] * Jj[1] +
          Ji[2] * Jj[2] +
          wr * wr * (pi[0] * rj[0] + pi[1] * rj[1] + pi[2] * rj[2]) +
          (i == j ? PW[i] ** 2 + 2e-3 : 0)
      }
      for (let n = 0; n < 3; n++) s += Ji[n] * ep[n] + wr * wr * pi[n] * er[n]
      b.push(s + PW[i] ** 2 * 1.5 * (REST[i] - this.q[i]))
    }
    let u = solve(A, b)
    const m = Math.max(1, ...u.map((x, i) => Math.abs(x) / VMAX[i]))
    const a = 1 - Math.exp(-dt * 22)
    for (let i = 0; i < 6; i++) {
      this.v[i] += (u[i] / m - this.v[i]) * a
      let n = this.q[i] + this.v[i] * dt
      if (n < LIM[i][0] || n > LIM[i][1]) {
        n = Math.min(LIM[i][1], Math.max(LIM[i][0], n))
        this.v[i] = 0
      }
      this.q[i] = n
    }
    return k
  }
}
// collision capsules [link, a, b, radius] in link frames, from the robot's own model file
export const CAPS = [
  [0, [0, 0, -0.1], [0, 0, 0.02], 0.06],
  [1, [0, -0.1, 0], [0, 0.02, 0], 0.06],
  [1, [0, 0, 0], [0, 0, 0.4], 0.05],
  [2, [0, 0.02, 0], [0, 0.14, 0], 0.055],
  [2, [0, 0, 0.01], [0, 0, 0.39], 0.038],
  [3, [0, -0.02, 0], [0, 0.12, 0], 0.04],
  [4, [0, 0, -0.02], [0, 0, 0.1], 0.04],
  [5, [0, 0.1, 0], [0, 0.235, 0], 0.045],
]
