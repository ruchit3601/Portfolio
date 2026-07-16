"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { skillMatrix, type SkillGroupKey, type Skill } from "@/lib/portfolio-data"
import { SectionHeading } from "./section-heading"

const groups = Object.keys(skillMatrix) as SkillGroupKey[]

function SkillNode({ skill }: { skill: Skill }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className={cn(
          "group flex w-full items-center justify-between gap-3 rounded-lg border border-border bg-card/60 px-3.5 py-3 text-left backdrop-blur transition-all",
          "hover:border-primary/50 hover:bg-accent/40 focus:border-primary/50 focus:outline-none",
        )}
        aria-expanded={open}
      >
        <span className="text-sm font-medium">{skill.name}</span>
        <span className="flex items-center gap-1" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors",
                i < skill.level ? "bg-primary" : "bg-secondary",
              )}
            />
          ))}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-full left-0 z-20 mb-2 w-60 rounded-xl border border-border bg-popover p-3.5 shadow-xl glow-ring"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold">{skill.name}</span>
              <span className="font-mono text-xs text-primary">{skill.years}</span>
            </div>
            <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              proficiency
              <span className="text-primary">{"█".repeat(skill.level)}</span>
              <span className="opacity-30">{"█".repeat(5 - skill.level)}</span>
            </div>
            <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              related projects
            </p>
            <div className="flex flex-wrap gap-1.5">
              {skill.projects.map((p) => (
                <span
                  key={p}
                  className="rounded-md border border-border bg-secondary px-1.5 py-0.5 text-[11px] text-secondary-foreground"
                >
                  {p}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function SkillsMatrix() {
  const [active, setActive] = useState<SkillGroupKey>("Languages")

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-4 py-24 md:px-6">
      <SectionHeading
        index="02"
        label="Skill Matrix"
        title="An interactive map of my toolkit"
        description="Grouped by domain and rated by depth. Hover or focus any node to reveal experience and the projects where I put it to work."
      />

      <div className="flex flex-wrap gap-2">
        {groups.map((g) => (
          <button
            key={g}
            onClick={() => setActive(g)}
            className={cn(
              "rounded-full border px-4 py-1.5 font-mono text-xs transition-all",
              active === g
                ? "border-primary/50 bg-primary text-primary-foreground"
                : "border-border bg-card/60 text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            {g}
            <span className="ml-1.5 opacity-60">{skillMatrix[g].length}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillMatrix[active].map((skill) => (
            <SkillNode key={skill.name} skill={skill} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
