'use client'

import { useEffect, useRef, useState } from 'react'

const colors = [
  'rgb(255, 255, 255)',
  'rgb(220, 220, 255)',
  'rgb(200, 230, 255)',
  'rgb(180, 255, 230)',
  'rgb(255, 240, 210)',
]

export default function InteractiveSmoke() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouse = useRef({ x: 0.5, y: 0.5 })
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const handleMove = (e: MouseEvent) => {
      mouse.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      }
    }

    el.addEventListener('mousemove', handleMove)
    return () => el.removeEventListener('mousemove', handleMove)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setPhase((p) => (p + 1) % colors.length)
    }, 2000)
    return () => clearInterval(timer)
  }, [])

  const next = colors[(phase + 1) % colors.length]

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        zIndex: 2,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: '20%',
          // top: '20%',
          width: '460px',
          height: '460px',
          borderRadius: '50%',
          background: `radial-gradient(circle at 40% 40%, ${colors[phase]}, ${next} 60%, transparent 100%)`,
          filter: 'blur(90px)',
          opacity: 0.75,
          transform: `translate(${(mouse.current.x - 0.5) * 80}px, ${(mouse.current.y - 0.5) * 80}px) scale(1)`,
          transition: 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1), background 1s ease',
          willChange: 'transform',
        }}
      />
    </div>
  )
}
