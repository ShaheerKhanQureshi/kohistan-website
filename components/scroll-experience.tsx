"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { motion, useScroll, useSpring } from "motion/react"

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-primary"
      style={{ scaleX }}
    />
  )
}

function subscribePointer(onChange: () => void) {
  const fine = window.matchMedia("(pointer: fine)")
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
  fine.addEventListener("change", onChange)
  reduced.addEventListener("change", onChange)
  return () => {
    fine.removeEventListener("change", onChange)
    reduced.removeEventListener("change", onChange)
  }
}

function pointerCursorEnabled() {
  return window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const enabled = useSyncExternalStore(subscribePointer, pointerCursorEnabled, () => false)
  const [label, setLabel] = useState("")
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (!enabled) return

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ring = { x: target.x, y: target.y }
    let frame = 0

    const render = () => {
      ring.x += (target.x - ring.x) * 0.16
      ring.y += (target.y - ring.y) * 0.16
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`
      frame = requestAnimationFrame(render)
    }
    frame = requestAnimationFrame(render)

    const onMove = (event: MouseEvent) => {
      target.x = event.clientX
      target.y = event.clientY
    }
    const onOver = (event: MouseEvent) => {
      const el = (event.target as Element | null)?.closest<HTMLElement>("[data-cursor], a, button, [role='button']")
      if (!el) {
        setActive(false)
        setLabel("")
        return
      }
      setActive(true)
      setLabel(el.dataset.cursor || "")
    }

    window.addEventListener("mousemove", onMove, { passive: true })
    window.addEventListener("mouseover", onOver, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseover", onOver)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden lg:block">
      <div
        ref={ringRef}
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border border-primary/70 bg-primary/5 transition-[width,height,background-color,border-color] duration-200 ease-out"
        style={{ width: active ? 46 : 30, height: active ? 46 : 30 }}
      >
        {label ? (
          <span className="whitespace-nowrap px-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-primary">
            {label}
          </span>
        ) : null}
      </div>
      <div ref={dotRef} className="absolute left-0 top-0 size-1.5 rounded-full bg-primary" />
    </div>
  )
}
