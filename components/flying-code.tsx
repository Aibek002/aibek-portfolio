'use client'

import { useEffect, useRef } from 'react'

const SNIPPETS = [
  'const app = next()',
  '<Component />',
  'npm run dev',
  'SELECT * FROM users',
  'await fetch(url)',
  'Route::get()',
  '=> {}',
  'git push',
  'useState()',
  '{ ...props }',
  'v-model="site"',
  'return true',
  'bot.on("message")',
  '</div>',
  'if (idea) build()',
  'import React',
  'php artisan serve',
  '200 OK',
  'async () => {}',
  '[1, 2, 3].map()',
  'npm install',
  'JOIN orders ON id',
]

const COLORS = ['#fde68a', '#60a5fa', '#c084fc', '#6ee7b7']
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

/** Code snippets that drift through space and fly after the mouse cursor. */
export function FlyingCode() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mouse = { x: 0, y: 0, active: false }
    let width = 0
    let height = 0
    let frame = 0
    let last = 0
    let time = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const count = width < 640 ? 10 : SNIPPETS.length
    const particles = SNIPPETS.slice(0, count).map((text, i) => {
      const heading = Math.random() * Math.PI * 2
      const speed = 12 + Math.random() * 16
      return {
        text,
        color: COLORS[i % COLORS.length],
        size: 12 + (i % 3) * 2,
        alpha: 0.3 + (i % 4) * 0.08,
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        driftX: Math.cos(heading) * speed,
        driftY: Math.sin(heading) * speed,
        // Place in the swarm around the cursor; outer snippets lag behind more.
        angle: i * GOLDEN_ANGLE,
        radius: 70 + 230 * Math.sqrt(i / count),
        pull: 9 - 6 * (i / count),
      }
    })

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      for (const p of particles) {
        ctx.save()
        ctx.translate(p.x, p.y)
        // Lean into the direction of flight.
        ctx.rotate(Math.max(-0.35, Math.min(0.35, p.vx * 0.0008)))
        ctx.globalAlpha = p.alpha
        ctx.fillStyle = p.color
        ctx.font = `${p.size}px ui-monospace, Menlo, Consolas, monospace`
        ctx.fillText(p.text, 0, 0)
        ctx.restore()
      }
    }

    const tick = (now: number) => {
      // Clamp so a background tab doesn't cause a jump on return.
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      time += dt

      for (const p of particles) {
        let ax: number
        let ay: number
        if (mouse.active) {
          const angle = p.angle + time * 0.25
          const targetX = mouse.x + Math.cos(angle) * p.radius
          const targetY = mouse.y + Math.sin(angle) * p.radius * 0.75
          // Damped spring towards the snippet's place in the swarm.
          const damping = 1.7 * Math.sqrt(p.pull)
          ax = (targetX - p.x) * p.pull - p.vx * damping
          ay = (targetY - p.y) * p.pull - p.vy * damping
        } else {
          ax = (p.driftX - p.vx) * 1.5
          ay = (p.driftY - p.vy) * 1.5
        }
        p.vx += ax * dt
        p.vy += ay * dt
        p.x += p.vx * dt
        p.y += p.vy * dt

        if (!mouse.active) {
          const margin = 100
          if (p.x < -margin) p.x = width + margin
          else if (p.x > width + margin) p.x = -margin
          if (p.y < -margin) p.y = height + margin
          else if (p.y > height + margin) p.y = -margin
        }
      }

      draw()
      frame = requestAnimationFrame(tick)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      if (reducedMotion.matches) {
        draw()
        return
      }
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      mouse.x = event.clientX
      mouse.y = event.clientY
      mouse.active = true
    }
    const onPointerLeave = () => {
      mouse.active = false
    }
    const onResize = () => {
      resize()
      draw()
    }

    start()
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('resize', onResize)
    reducedMotion.addEventListener('change', start)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', onResize)
      reducedMotion.removeEventListener('change', start)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  )
}
