"use client"

import type React from "react"
import { useRef, useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  as?: "button" | "a"
  href?: string
  target?: string
  rel?: string
  ariaLabel?: string
}

export function MagneticButton({
  children,
  className,
  onClick,
  as = "button",
  href,
  target,
  rel,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - (rect.left + rect.width / 2)
    const y = e.clientY - (rect.top + rect.height / 2)
    setPos({ x: x * 0.25, y: y * 0.25 })
  }

  const reset = () => setPos({ x: 0, y: 0 })

  const inner = (
    <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
  )

  const commonClass = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-lg px-6 py-3 text-sm font-medium transition-colors",
    className,
  )

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.3 }}
      className="inline-block"
    >
      {as === "a" ? (
        <a href={href} target={target} rel={rel} aria-label={ariaLabel} className={commonClass}>
          {inner}
        </a>
      ) : (
        <button type="button" onClick={onClick} aria-label={ariaLabel} className={commonClass}>
          {inner}
        </button>
      )}
    </motion.div>
  )
}
