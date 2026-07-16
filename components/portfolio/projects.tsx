"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Github, ExternalLink, ArrowUpRight, Layers, Zap, Target } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { projects, projectFilters, type Project } from "@/lib/portfolio-data"
import { SectionHeading } from "./section-heading"

function TiltCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const reset = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="group relative"
    >
      <button
        onClick={onOpen}
        className="block w-full overflow-hidden rounded-2xl border border-border bg-card/60 text-left backdrop-blur transition-colors hover:border-primary/40"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={project.image || "/placeholder.svg"}
            alt={`${project.title} preview`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/80 text-primary opacity-0 backdrop-blur transition-all group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
          <span className="absolute bottom-3 left-3 rounded-md border border-border bg-background/80 px-2 py-1 font-mono text-[10px] text-primary backdrop-blur">
            {project.impact}
          </span>
        </div>
        <div className="p-5">
          <div className="mb-1.5 flex items-center justify-between">
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <span className="font-mono text-xs text-muted-foreground">{project.date}</span>
          </div>
          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="rounded-md border border-border bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="rounded-md border border-border px-2 py-0.5 text-[11px] text-muted-foreground">
                +{project.tech.length - 4}
              </span>
            )}
          </div>
        </div>
      </button>
    </motion.div>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<string>("All")
  const [selected, setSelected] = useState<Project | null>(null)

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category.includes(filter as Project["category"][number]))

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-4 py-24 md:px-6">
      <SectionHeading
        index="03"
        label="Deployments"
        title="Selected projects"
        description="Real systems I designed and shipped. Filter by domain, then open any card for architecture, features, and the challenges I solved."
      />

      <div className="mb-8 flex flex-wrap gap-2">
        {projectFilters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-1.5 font-mono text-xs transition-all",
              filter === f
                ? "border-primary/50 bg-primary text-primary-foreground"
                : "border-border bg-card/60 text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <TiltCard key={p.id} project={p} onOpen={() => setSelected(p)} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="py-12 text-center font-mono text-sm text-muted-foreground">
          No deployments match this filter yet.
        </p>
      )}

      <Dialog open={!!selected} onOpenChange={(v) => !v && setSelected(null)}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-border bg-popover p-0">
          {selected && (
            <>
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={selected.image || "/placeholder.svg"}
                  alt={`${selected.title} preview`}
                  fill
                  className="object-cover"
                  sizes="672px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-popover to-transparent" />
              </div>
              <div className="space-y-6 p-6">
                <DialogHeader className="space-y-1 text-left">
                  <DialogTitle className="text-2xl">{selected.title}</DialogTitle>
                  <DialogDescription className="font-mono text-xs text-primary">
                    {selected.date} · {selected.impact}
                  </DialogDescription>
                </DialogHeader>

                <p className="leading-relaxed text-muted-foreground">{selected.longDescription}</p>

                <div>
                  <h4 className="mb-2.5 flex items-center gap-2 text-sm font-semibold">
                    <Zap className="h-4 w-4 text-primary" /> Key Features
                  </h4>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {selected.features.map((f) => (
                      <li key={f} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-border bg-card/60 p-4">
                    <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                      <Layers className="h-4 w-4 text-primary" /> Architecture
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">{selected.architecture}</p>
                  </div>
                  <div className="rounded-xl border border-border bg-card/60 p-4">
                    <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                      <Target className="h-4 w-4 text-primary" /> Challenges Solved
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">{selected.challenges}</p>
                  </div>
                </div>

                <div>
                  <h4 className="mb-2.5 text-sm font-semibold">Tech Stack</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-border bg-secondary px-2 py-1 text-xs text-secondary-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    <Github className="h-4 w-4" /> View Code
                  </a>
                  {selected.demo !== "#" && (
                    <a
                      href={selected.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <ExternalLink className="h-4 w-4" /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
