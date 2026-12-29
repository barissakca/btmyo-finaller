import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Radio, RotateCcw, Sparkles } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

type AnimMode = 'mesh' | 'wave' | 'orbit' | 'matrix'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  angle: number
  orbitRadius: number
  speed: number
}

interface Ripple {
  x: number
  y: number
  radius: number
  maxRadius: number
  alpha: number
}

const MODE_LABELS: { id: AnimMode; label: string; desc: string }[] = [
  { id: 'mesh', label: 'Ağ', desc: 'Düğüm bağlantıları' },
  { id: 'wave', label: 'Dalga', desc: 'Vektör alanı' },
  { id: 'orbit', label: 'Yörünge', desc: 'Çekim akışı' },
  { id: 'matrix', label: 'Matris', desc: 'Sinyal ızgarası' },
]

export function InteractivePlayground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const { theme } = useTheme()

  const [mode, setMode] = useState<AnimMode>('mesh')
  const [playing, setPlaying] = useState(true)
  const [repel, setRepel] = useState(false)
  const [rippleCount, setRippleCount] = useState(0)
  const [pointerCoords, setPointerCoords] = useState<{ x: number; y: number } | null>(null)

  const stateRef = useRef({
    mode: 'mesh' as AnimMode,
    playing: true,
    repel: false,
    theme: 'light' as 'light' | 'dark',
    mouseX: -999,
    mouseY: -999,
    inside: false,
    ripples: [] as Ripple[],
    particles: [] as Particle[],
    time: 0,
  })

  useEffect(() => {
    stateRef.current.mode = mode
  }, [mode])

  useEffect(() => {
    stateRef.current.playing = playing
  }, [playing])

  useEffect(() => {
    stateRef.current.repel = repel
  }, [repel])

  useEffect(() => {
    stateRef.current.theme = theme
  }, [theme])

  const seedParticles = (width: number, height: number) => {
    const count = Math.min(58, Math.max(30, Math.floor((width * height) / 6200)))
    const list: Particle[] = []
    for (let i = 0; i < count; i++) {
      list.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.85,
        vy: (Math.random() - 0.5) * 0.85,
        r: 1.8 + Math.random() * 2.2,
        angle: Math.random() * Math.PI * 2,
        orbitRadius: 28 + Math.random() * Math.min(width, height) * 0.36,
        speed: (0.006 + Math.random() * 0.012) * (Math.random() > 0.5 ? 1 : -1),
      })
    }
    stateRef.current.particles = list
  }

  const emitRipple = (x?: number, y?: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const rx = x ?? rect.width * 0.5
    const ry = y ?? rect.height * 0.5
    stateRef.current.ripples.push({
      x: rx,
      y: ry,
      radius: 6,
      maxRadius: Math.max(rect.width, rect.height) * 0.72,
      alpha: 0.9,
    })
    setRippleCount((c) => c + 1)
  }

  const handleReset = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    seedParticles(rect.width, rect.height)
    stateRef.current.ripples = []
    stateRef.current.time = 0
    setRippleCount(0)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (stateRef.current.particles.length === 0) {
        seedParticles(width, height)
      }
    }

    resize()
    let resizeRaf = 0
    const ro = new ResizeObserver(() => {
      window.cancelAnimationFrame(resizeRaf)
      resizeRaf = window.requestAnimationFrame(resize)
    })
    ro.observe(container)

    const render = () => {
      const s = stateRef.current
      if (s.playing) {
        s.time += 0.022
      }

      const isDark = s.theme === 'dark'
      const accent = isDark ? '240, 100, 56' : '217, 72, 30'
      const secondary = isDark ? '96, 165, 250' : '29, 78, 216'
      const ink = isDark ? '241, 243, 245' : '18, 20, 23'

      ctx.clearRect(0, 0, width, height)

      // Update ripples
      for (let i = s.ripples.length - 1; i >= 0; i--) {
        const rp = s.ripples[i]
        if (s.playing) {
          rp.radius += 3.8
          rp.alpha *= 0.968
        }
        ctx.beginPath()
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${accent}, ${rp.alpha.toFixed(3)})`
        ctx.lineWidth = 1.5
        ctx.stroke()

        if (rp.radius > rp.maxRadius || rp.alpha < 0.02) {
          s.ripples.splice(i, 1)
        }
      }

      if (s.mode === 'mesh') {
        const pts = s.particles
        const maxDist = 112

        for (let i = 0; i < pts.length; i++) {
          const p = pts[i]
          if (s.playing) {
            if (s.inside) {
              const dx = s.mouseX - p.x
              const dy = s.mouseY - p.y
              const dist = Math.hypot(dx, dy) || 1
              if (dist < 150) {
                const force = ((150 - dist) / 150) * 0.22 * (s.repel ? -1 : 1)
                p.vx += (dx / dist) * force
                p.vy += (dy / dist) * force
              }
            }

            // Ripple impulse
            for (const rp of s.ripples) {
              const dx = p.x - rp.x
              const dy = p.y - rp.y
              const dist = Math.hypot(dx, dy) || 1
              if (Math.abs(dist - rp.radius) < 22) {
                p.vx += (dx / dist) * 0.55
                p.vy += (dy / dist) * 0.55
              }
            }

            p.vx *= 0.985
            p.vy *= 0.985
            p.x += p.vx
            p.y += p.vy

            if (p.x < 8) {
              p.x = 8
              p.vx *= -1
            } else if (p.x > width - 8) {
              p.x = width - 8
              p.vx *= -1
            }
            if (p.y < 8) {
              p.y = 8
              p.vy *= -1
            } else if (p.y > height - 8) {
              p.y = height - 8
              p.vy *= -1
            }
          }

          for (let j = i + 1; j < pts.length; j++) {
            const q = pts[j]
            const d = Math.hypot(p.x - q.x, p.y - q.y)
            if (d < maxDist) {
              const alpha = (1 - d / maxDist) * (isDark ? 0.34 : 0.26)
              ctx.beginPath()
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(q.x, q.y)
              ctx.strokeStyle = `rgba(${ink}, ${alpha.toFixed(3)})`
              ctx.lineWidth = 1
              ctx.stroke()
            }
          }

          if (s.inside) {
            const dm = Math.hypot(p.x - s.mouseX, p.y - s.mouseY)
            if (dm < 135) {
              const alpha = (1 - dm / 135) * 0.65
              ctx.beginPath()
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(s.mouseX, s.mouseY)
              ctx.strokeStyle = `rgba(${accent}, ${alpha.toFixed(3)})`
              ctx.lineWidth = 1.15
              ctx.stroke()
            }
          }

          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fillStyle = i % 5 === 0 ? `rgba(${accent}, 0.92)` : `rgba(${ink}, 0.65)`
          ctx.fill()
        }
      } else if (s.mode === 'wave') {
        const spacing = 28
        const cols = Math.floor(width / spacing)
        const rows = Math.floor(height / spacing)
        const offsetX = (width - (cols - 1) * spacing) / 2
        const offsetY = (height - (rows - 1) * spacing) / 2

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const bx = offsetX + c * spacing
            const by = offsetY + r * spacing
            let wave = Math.sin(c * 0.42 + s.time * 2.1) * Math.cos(r * 0.42 + s.time * 1.4)

            let mouseBoost = 0
            if (s.inside) {
              const dm = Math.hypot(bx - s.mouseX, by - s.mouseY)
              if (dm < 140) {
                mouseBoost = (1 - dm / 140) * (s.repel ? -1 : 1)
              }
            }

            for (const rp of s.ripples) {
              const dr = Math.hypot(bx - rp.x, by - rp.y)
              const delta = Math.abs(dr - rp.radius)
              if (delta < 34) {
                wave += (1 - delta / 34) * 1.5 * rp.alpha
              }
            }

            const angle = wave * 1.2 + mouseBoost * 2.2
            const len = 7 + Math.abs(wave) * 6 + Math.abs(mouseBoost) * 8
            const ex = bx + Math.cos(angle) * len
            const ey = by + Math.sin(angle) * len

            const hot = Math.abs(mouseBoost) > 0.15 || Math.abs(wave) > 0.95
            ctx.beginPath()
            ctx.moveTo(bx, by)
            ctx.lineTo(ex, ey)
            ctx.strokeStyle = hot
              ? `rgba(${accent}, ${(0.45 + Math.min(0.55, Math.abs(mouseBoost) + 0.25)).toFixed(2)})`
              : `rgba(${ink}, ${isDark ? 0.28 : 0.22})`
            ctx.lineWidth = hot ? 1.8 : 1.15
            ctx.stroke()

            ctx.beginPath()
            ctx.arc(ex, ey, hot ? 2.1 : 1.3, 0, Math.PI * 2)
            ctx.fillStyle = hot ? `rgba(${accent}, 0.95)` : `rgba(${secondary}, 0.55)`
            ctx.fill()
          }
        }
      } else if (s.mode === 'orbit') {
        const cx = s.inside ? width * 0.5 + (s.mouseX - width * 0.5) * 0.35 : width * 0.5
        const cy = s.inside ? height * 0.5 + (s.mouseY - height * 0.5) * 0.35 : height * 0.5

        // Draw subtle concentric rings
        for (let k = 1; k <= 4; k++) {
          ctx.beginPath()
          ctx.arc(cx, cy, k * Math.min(width, height) * 0.1, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(${ink}, ${isDark ? 0.09 : 0.08})`
          ctx.lineWidth = 1
          ctx.stroke()
        }

        // Core nucleus
        ctx.beginPath()
        ctx.arc(cx, cy, 5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${accent}, 0.95)`
        ctx.fill()

        const dir = s.repel ? -1 : 1
        for (let i = 0; i < s.particles.length; i++) {
          const p = s.particles[i]
          if (s.playing) {
            p.angle += p.speed * 2.1 * dir
          }
          const wobble = Math.sin(s.time * 2 + i) * 7
          const px = cx + Math.cos(p.angle) * (p.orbitRadius + wobble)
          const py = cy + Math.sin(p.angle) * (p.orbitRadius * 0.68 + wobble)

          const tailAngle = p.angle - p.speed * 11 * dir
          const tx = cx + Math.cos(tailAngle) * (p.orbitRadius + wobble)
          const ty = cy + Math.sin(tailAngle) * (p.orbitRadius * 0.68 + wobble)

          ctx.beginPath()
          ctx.moveTo(tx, ty)
          ctx.lineTo(px, py)
          ctx.strokeStyle = i % 3 === 0 ? `rgba(${accent}, 0.55)` : `rgba(${secondary}, 0.45)`
          ctx.lineWidth = 1.6
          ctx.stroke()

          ctx.beginPath()
          ctx.arc(px, py, p.r, 0, Math.PI * 2)
          ctx.fillStyle = i % 3 === 0 ? `rgba(${accent}, 0.95)` : `rgba(${ink}, 0.8)`
          ctx.fill()
        }
      } else if (s.mode === 'matrix') {
        const cell = 26
        const cols = Math.floor(width / cell)
        const rows = Math.floor(height / cell)
        const ox = (width - cols * cell) / 2
        const oy = (height - rows * cell) / 2

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = ox + c * cell + 3
            const y = oy + r * cell + 3
            const size = cell - 6
            const cx = x + size / 2
            const cy = y + size / 2

            let energy = (Math.sin(c * 0.55 - s.time * 2.6 + r * 0.35) + 1) * 0.16

            if (s.inside) {
              const d = Math.hypot(cx - s.mouseX, cy - s.mouseY)
              if (d < 120) {
                energy += (1 - d / 120) * (s.repel ? 0.5 : 0.85)
              }
            }

            for (const rp of s.ripples) {
              const d = Math.hypot(cx - rp.x, cy - rp.y)
              if (Math.abs(d - rp.radius) < 28) {
                energy += 0.85 * rp.alpha
              }
            }

            energy = Math.min(1, energy)
            ctx.fillStyle =
              energy > 0.48
                ? `rgba(${accent}, ${(energy * 0.72).toFixed(2)})`
                : `rgba(${ink}, ${(energy * (isDark ? 0.25 : 0.14)).toFixed(2)})`
            ctx.strokeStyle = `rgba(${ink}, ${isDark ? 0.08 : 0.07})`
            ctx.lineWidth = 1
            ctx.fillRect(x, y, size, size)
            ctx.strokeRect(x, y, size, size)
          }
        }
      }

      rafId = window.requestAnimationFrame(render)
    }

    rafId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.cancelAnimationFrame(resizeRaf)
      ro.disconnect()
    }
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    stateRef.current.mouseX = x
    stateRef.current.mouseY = y
    stateRef.current.inside = true
    setPointerCoords({ x: Math.round(x), y: Math.round(y) })
  }

  const handlePointerLeave = () => {
    stateRef.current.inside = false
    setPointerCoords(null)
  }

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    emitRipple(e.clientX - rect.left, e.clientY - rect.top)
  }

  return (
    <div
      className="flex h-full flex-col overflow-hidden rounded-xl border transition-colors"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border)',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      {/* Top toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--bg-elevated)',
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: playing ? 'var(--success)' : 'var(--text-muted)' }}
          />
          <span className="font-mono-tech text-[11px] font-semibold tracking-wider uppercase">
            Etkileşimli Tuval
          </span>
        </div>

        {/* Mode selector pills */}
        <div
          className="flex items-center gap-1 rounded-md border p-0.5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border)',
          }}
        >
          {MODE_LABELS.map((item) => {
            const active = mode === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className="font-mono-tech rounded px-2.5 py-1 text-[11px] font-medium transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'transparent',
                  color: active ? 'var(--accent-ink)' : 'var(--text-secondary)',
                }}
                title={item.desc}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Interactive Canvas */}
      <div ref={containerRef} className="relative min-h-[260px] flex-1 select-none sm:min-h-[300px]">
        <canvas
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleCanvasClick}
          data-cursor="interactive"
          className="block h-full w-full cursor-crosshair"
        />

        {/* Subtle telemetry overlay */}
        <div
          className="font-mono-tech pointer-events-none absolute top-3 left-3 flex items-center gap-3 rounded border px-2 py-1 text-[10px] backdrop-blur-sm"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--bg-surface) 78%, transparent)',
            borderColor: 'var(--border)',
            color: 'var(--text-muted)',
          }}
        >
          <span>MOD: {MODE_LABELS.find((m) => m.id === mode)?.label.toLocaleUpperCase('tr-TR')}</span>
          <span>DALGA: {rippleCount}</span>
          <span className="tabular-nums">
            {pointerCoords ? `X:${pointerCoords.x} Y:${pointerCoords.y}` : 'Tıkla / Gezin'}
          </span>
        </div>
      </div>

      {/* Bottom interactive controls */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-t px-3.5 py-2.5"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--bg-elevated)',
        }}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Duraklat' : 'Oynat'}
          </button>

          <button
            type="button"
            onClick={() => setRepel((r) => !r)}
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors"
            style={{
              backgroundColor: repel ? 'var(--accent-soft)' : 'var(--bg-surface)',
              borderColor: repel ? 'var(--accent)' : 'var(--border)',
              color: repel ? 'var(--accent)' : 'var(--text-primary)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {repel ? 'İtme Aktif' : 'Çekim Aktif'}
          </button>

          <button
            type="button"
            onClick={() => emitRipple()}
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            <Radio className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            Dalga Gönder
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border)',
            color: 'var(--text-secondary)',
          }}
        >
          <RotateCcw className="h-3 w-3" />
          Sıfırla
        </button>
      </div>
    </div>
  )
}
