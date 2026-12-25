'use client'

import { useEffect, useRef } from 'react'

const GLYPHS = ['{', '}', '<', '>', '/', ';', '(', ')', '[', ']', '=', '+', '*', '#', '$', '&', '0', '1', '=>', '</', '&&', '::', 'if', 'fn']
/** A particle goes through these colours as it ages: white-hot at the cursor, then teal. */
const COLORS = ['#ffffff', '#c9fff4', '#5eead4', '#2dd4a7', '#138a72']
const GLYPH_SIZE = 10
const CELL = 20

/** Distance along the cursor's path between two glyphs, px. */
const GLYPH_STEP = 5
/** Dust specks released together with every glyph. */
const DUST_PER_GLYPH = 4
const MAX_PARTICLES = 3200

type Particle = {
  /** Index in GLYPHS, or -1 for a speck of dust. */
  glyph: number
  x: number
  y: number
  vx: number
  vy: number
  size: number
  angle: number
  spin: number
  /** Personal drift that spreads the old end of the trail into a cloud. */
  driftX: number
  driftY: number
  age: number
  life: number
}

/** Draws every glyph in every colour once, so that frames only have to copy images. */
function createAtlas(dpr: number) {
  const atlas = document.createElement('canvas')
  atlas.width = GLYPHS.length * CELL * dpr
  atlas.height = COLORS.length * CELL * dpr
  const ctx = atlas.getContext('2d')
  if (!ctx) return null
  ctx.scale(dpr, dpr)
  ctx.font = `700 ${GLYPH_SIZE}px ui-monospace, Menlo, Consolas, monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  COLORS.forEach((color, row) => {
    ctx.fillStyle = color
    ctx.shadowColor = color
    ctx.shadowBlur = 3 * dpr
    GLYPHS.forEach((glyph, col) => ctx.fillText(glyph, (col + 0.5) * CELL, (row + 0.5) * CELL))
  })
  return atlas
}

/** A trail of tiny code symbols behind the cursor that crumbles into glowing dust. */
export function FlyingCode() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(Math.ceil(window.devicePixelRatio || 1), 2)
    const atlas = createAtlas(dpr)
    if (!atlas) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mouse = { x: 0, y: 0, active: false }
    /** Where the trail has been drawn up to. */
    const tail = { x: 0, y: 0 }
    let particles: Particle[] = []
    let width = 0
    let height = 0
    let frame = 0
    let last = 0
    let time = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
    }

    const emit = (x: number, y: number, vx: number, vy: number, glyph: number) => {
      const isDust = glyph < 0
      const spread = isDust ? 5 : 1.5
      const kick = isDust ? 16 : 6
      const drift = Math.random() * (isDust ? 75 : 40)
      const heading = Math.random() * Math.PI * 2
      particles.push({
        glyph,
        x: x + (Math.random() - 0.5) * spread,
        y: y + (Math.random() - 0.5) * spread,
        vx: vx + (Math.random() - 0.5) * kick,
        vy: vy + (Math.random() - 0.5) * kick,
        size: isDust ? 0.7 + Math.random() * 0.9 : 0.55 + Math.random() * 0.45,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 3,
        driftX: Math.cos(heading) * drift,
        driftY: Math.sin(heading) * drift,
        age: 0,
        life: (isDust ? 1.8 : 1.2) + Math.random() * 1.7,
      })
    }

    /** Fills the path the cursor has covered since the previous frame. */
    const extendTrail = (dt: number) => {
      const dx = mouse.x - tail.x
      const dy = mouse.y - tail.y
      const steps = Math.floor(Math.hypot(dx, dy) / GLYPH_STEP)
      if (steps === 0) return
      // The trail inherits a little of the cursor's speed.
      const inherit = 0.03 / Math.max(dt, 0.008)
      const vx = Math.max(-40, Math.min(40, dx * inherit))
      const vy = Math.max(-40, Math.min(40, dy * inherit))
      for (let i = 1; i <= steps && particles.length < MAX_PARTICLES; i++) {
        const x = tail.x + (dx * i) / steps
        const y = tail.y + (dy * i) / steps
        emit(x, y, vx, vy, Math.floor(Math.random() * GLYPHS.length))
        for (let d = 0; d < DUST_PER_GLYPH; d++) emit(x, y, vx, vy, -1)
      }
      tail.x = mouse.x
      tail.y = mouse.y
    }

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      time += dt
      if (mouse.active) extendTrail(dt)

      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.globalAlpha = 1
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.globalCompositeOperation = 'lighter'

      particles = particles.filter((p) => (p.age += dt) < p.life)
      const drag = Math.exp(-1.6 * dt)
      for (const p of particles) {
        const progress = p.age / p.life
        // Swirling currents: weak next to the cursor, stronger as the trail falls apart.
        const flow =
          Math.sin(p.x * 0.021 + time * 0.7) * 2.2 +
          Math.cos(p.y * 0.024 - time * 0.6) * 2.2 +
          Math.sin((p.x + p.y) * 0.055 + time) * 1.4
        const decay = Math.min(p.age * 1.1, 1)
        const force = 120 * decay * (p.glyph < 0 ? 1.25 : 0.85)
        p.vx = (p.vx + (Math.cos(flow) * force + p.driftX * decay) * dt) * drag
        p.vy = (p.vy + (Math.sin(flow) * force + p.driftY * decay - 14) * dt) * drag
        p.x += p.vx * dt
        p.y += p.vy * dt

        const row = Math.min(Math.floor(progress * 1.5 * COLORS.length), COLORS.length - 1)
        ctx.globalAlpha = progress < 0.3 ? 1 : ((1 - progress) / 0.7) ** 1.3
        if (p.glyph < 0) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
          ctx.fillStyle = COLORS[row]
          ctx.fillRect(p.x, p.y, p.size, p.size)
        } else {
          const angle = p.angle + p.spin * p.age
          const scale = p.size * (1 - 0.35 * progress) * dpr
          const cos = Math.cos(angle) * scale
          const sin = Math.sin(angle) * scale
          ctx.setTransform(cos, sin, -sin, cos, p.x * dpr, p.y * dpr)
          const cell = CELL * dpr
          ctx.drawImage(atlas, p.glyph * cell, row * cell, cell, cell, -CELL / 2, -CELL / 2, CELL, CELL)
        }
      }
      ctx.globalCompositeOperation = 'source-over'

      // Sleep once the trail is gone; the next mouse move wakes the loop up.
      frame = particles.length > 0 ? requestAnimationFrame(tick) : 0
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || reducedMotion.matches) return
      if (!mouse.active) {
        tail.x = event.clientX
        tail.y = event.clientY
      }
      mouse.x = event.clientX
      mouse.y = event.clientY
      mouse.active = true
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    const onPointerLeave = () => {
      mouse.active = false
    }

    resize()
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('resize', resize)
    reducedMotion.addEventListener('change', onPointerLeave)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', resize)
      reducedMotion.removeEventListener('change', onPointerLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  )
}
