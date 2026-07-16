"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

const bootLines = [
  "initializing kernel...",
  "mounting /profile ruchit.chudasama",
  "loading skill matrix [ok]",
  "indexing projects [ok]",
  "establishing neural links...",
  "system ready",
]

export function LoadingScreen() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)
  const [lineIndex, setLineIndex] = useState(0)

  useEffect(() => {
    const start = Date.now()
    const duration = 2000
    let raf = 0

    const tick = () => {
      const elapsed = Date.now() - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)
      setLineIndex(Math.min(bootLines.length - 1, Math.floor((pct / 100) * bootLines.length)))
      if (pct < 100) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setVisible(false), 350)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-full max-w-md px-6 font-mono text-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-primary" />
              <span className="text-primary">ruchit.os</span>
              <span className="text-muted-foreground">/ boot</span>
            </div>
            <div className="mb-4 space-y-1.5">
              {bootLines.slice(0, lineIndex + 1).map((line, i) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 text-muted-foreground"
                >
                  <span className="text-primary/70">$</span>
                  <span>{line}</span>
                  {i === lineIndex && <span className="animate-blink text-primary">_</span>}
                </motion.div>
              ))}
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>loading</span>
              <span>{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
