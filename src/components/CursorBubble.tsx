import { useEffect, useRef, useState } from 'react'

/**
 * Tactile floating bubble cursor that tracks directly behind the native pointer
 * with zero offset drift, smooth spring-like interpolation, and hover/press states.
 */
export function CursorBubble() {
  const bubbleRef = useRef<HTMLDivElement | null>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const media = window.matchMedia('(pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!media.matches || reduced.matches) return

    setEnabled(true)

    let targetX = -120
    let targetY = -120
    let currentX = -120
    let currentY = -120
    let scale = 1
    let targetScale = 1
    let visible = false
    let rafId = 0

    const isInteractiveTarget = (el: EventTarget | null): boolean => {
      if (!(el instanceof Element)) return false
      return Boolean(
        el.closest(
          'a, button, input, select, textarea, label, [role="button"], [data-cursor="interactive"]'
        )
      )
    }

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      if (!visible) {
        currentX = targetX
        currentY = targetY
        visible = true
      }
      if (bubbleRef.current) {
        bubbleRef.current.style.opacity = '1'
      }
      const hovering = isInteractiveTarget(e.target)
      targetScale = hovering ? 1.55 : 1
    }

    const onPointerDown = () => {
      targetScale = 0.78
    }

    const onPointerUp = (e: PointerEvent) => {
      targetScale = isInteractiveTarget(e.target) ? 1.55 : 1
    }

    const onMouseLeave = () => {
      visible = false
      if (bubbleRef.current) {
        bubbleRef.current.style.opacity = '0'
      }
    }

    const tick = () => {
      const ease = 0.2
      currentX += (targetX - currentX) * ease
      currentY += (targetY - currentY) * ease
      scale += (targetScale - scale) * 0.22

      if (bubbleRef.current) {
        bubbleRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`
      }
      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    document.documentElement.addEventListener('mouseleave', onMouseLeave)

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.documentElement.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      ref={bubbleRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] h-9 w-9 rounded-full opacity-0 transition-opacity duration-200 will-change-transform"
      style={{
        background:
          'radial-gradient(circle at 32% 28%, var(--cursor-highlight) 0%, var(--cursor-fill) 52%, transparent 100%)',
        border: '1.5px solid var(--cursor-ring)',
        boxShadow: 'inset 0 1px 2px var(--cursor-highlight), 0 0 18px var(--cursor-fill)',
        backdropFilter: 'blur(1.5px)',
      }}
    />
  )
}
