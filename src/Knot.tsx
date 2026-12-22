import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

// A trefoil centerline with a tube sampled in its local normal plane.
function makeKnot() {
  const points: number[] = []
  const tau = 2 * Math.PI
  const { sin, cos, hypot } = Math
  for (let i = 0; i < 360; i++) {
    const u = (i * tau) / 360
    const x = sin(u) + 2 * sin(2 * u)
    const y = cos(u) - 2 * cos(2 * u)
    const z = -sin(3 * u)
    const dx = cos(u) + 4 * cos(2 * u)
    const dy = -sin(u) + 4 * sin(2 * u)
    const dz = -3 * cos(3 * u)
    const length = hypot(dx, dy, dz)
    const nx = -dy / hypot(dx, dy)
    const ny = dx / hypot(dx, dy)
    for (let j = 0; j < 76; j++) {
      const v = (tau * j) / 76 + u * 2
      const a = 0.78 * cos(v)
      const b = (0.78 * sin(v)) / length
      points.push(
        x + nx * a - dz * ny * b,
        y + ny * a + dz * nx * b,
        z + (dx * ny - dy * nx) * b,
      )
    }
  }
  return new Float32Array(points)
}

const points = makeKnot()

export default function Knot() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const angle = useRef(0.33)
  const [playing, setPlaying] = useState(
    () => !matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext('2d')!
    let frame = 0,
      last = 0
    function draw(time: number) {
      if (playing) frame = requestAnimationFrame(draw)
      if (time && time - last < 40) return
      if (playing && last) angle.current += Math.min(time - last, 70) * 0.00016
      last = time
      const a = angle.current
      const c = Math.cos(a),
        s = Math.sin(a)
      const tilt = 0.29 * Math.sin(2 * a)
      const cos = Math.cos(tilt),
        sin = Math.sin(tilt)
      ctx.clearRect(0, 0, 1000, 900)
      ctx.fillStyle = '#ff4313'
      for (let i = 0; i < points.length; i += 3) {
        const x = points[i],
          y = points[i + 1],
          z = points[i + 2]
        const h = cos * y - sin * z
        const depth = z * cos + y * sin
        const r = 1.85 + depth * 0.32
        ctx.globalAlpha = 0.62 + depth * 0.16
        ctx.fillRect(
          500 + 116 * (x * c - h * s),
          450 + 116 * (x * s + h * c),
          2 * r,
          2 * r,
        )
      }
    }
    draw(0)
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && playing) frame = requestAnimationFrame(draw)
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [playing])
  return (
    <figure>
      <canvas
        width="1000"
        height="900"
        ref={canvas}
        aria-label="A trefoil knot drawn with rotating orange points"
      />
      <figcaption>
        <span>Fig. 01 &nbsp;/&nbsp; Trefoil knot</span>
        <button
          aria-label={playing ? 'Pause rotation' : 'Play rotation'}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? (
            <Pause size={13} fill="currentColor" />
          ) : (
            <Play size={13} fill="currentColor" />
          )}
        </button>
      </figcaption>
    </figure>
  )
}
