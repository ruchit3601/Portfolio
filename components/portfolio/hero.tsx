"use client"

import { useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Circle, Cpu, Activity } from "lucide-react"
import { profile } from "@/lib/portfolio-data"
import { NeuralVisualization } from "./neural-visualization"
import { MagneticButton } from "./magnetic-button"

function RotatingRole() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % profile.roles.length), 2600)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-primary text-glow"
        >
          {profile.roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const loadingSkills = [
  { name: "AI / ML", value: 88 },
  { name: "Full Stack", value: 95 },
  { name: "Cloud & DevOps", value: 82 },
]

function ActivityGraph() {
  const cells = useMemo(
    () => Array.from({ length: 91 }, () => Math.floor(Math.random() * 5)),
    [],
  )
  const shades = [
    "bg-secondary",
    "bg-primary/20",
    "bg-primary/40",
    "bg-primary/70",
    "bg-primary",
  ]
  return (
    <div className="grid grid-flow-col grid-rows-7 gap-1">
      {cells.map((c, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 + i * 0.004, duration: 0.2 }}
          className={`h-2 w-2 rounded-[2px] ${shades[c]}`}
        />
      ))}
    </div>
  )
}

export function Hero() {
  return (
    <section id="hero" className="relative mx-auto flex min-h-screen max-w-6xl items-center px-4 pt-28 pb-16 md:px-6">
      <div className="grid w-full items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        {/* Left: identity */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl"
          >
            {profile.firstName}
            <br />
            {profile.lastName}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-4 text-2xl font-medium tracking-tight md:text-3xl"
          >
            <RotatingRole />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-primary" />
              {profile.experienceYears} years
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              as="a"
              href={profile.links.resume}
              className="border border-border bg-card text-foreground hover:border-primary/50 hover:text-primary"
            >
              <Download className="h-4 w-4" />
              Resume
            </MagneticButton>
            <div className="flex items-center gap-1">
              {[
                { icon: Github, href: profile.links.github, label: "GitHub" },
                { icon: Linkedin, href: profile.links.linkedin, label: "LinkedIn" },
                { icon: Mail, href: profile.links.email, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: AI dashboard visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur">
            {/* window bar */}
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
              </div>
              <span className="font-mono text-xs text-muted-foreground">profile_scan.tsx</span>
              <Activity className="h-3.5 w-3.5 text-primary" />
            </div>

            {/* neural canvas */}
            <div className="relative h-40 border-b border-border bg-background/40">
              <NeuralVisualization />
              <div className="absolute left-4 top-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                neural links · active
              </div>
            </div>

            {/* skills loading */}
            <div className="space-y-3 p-4">
              {loadingSkills.map((s, i) => (
                <div key={s.name}>
                  <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                    <span className="text-muted-foreground">{s.name}</span>
                    <span className="text-primary">{s.value}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${s.value}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.15, ease: "easeOut" }}
                      className="h-full rounded-full bg-primary"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* activity graph */}
            <div className="border-t border-border p-4">
              <div className="mb-2.5 flex items-center justify-between font-mono text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Circle className="h-2.5 w-2.5 fill-primary text-primary" />
                  contribution activity
                </span>
                <span>13 weeks</span>
              </div>
              <ActivityGraph />
            </div>
          </div>

          {/* floating stat chip */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="absolute -right-3 -top-4 hidden rounded-xl border border-border bg-card px-3 py-2 shadow-lg glow-ring md:block"
          >
            <div className="font-mono text-[10px] uppercase text-muted-foreground">focus</div>
            <div className="text-xs font-medium text-primary">AI · Cloud · Full-Stack</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
