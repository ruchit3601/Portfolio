"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown, MapPin, Sparkles, Cpu, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { experiences } from "@/lib/portfolio-data"
import { SectionHeading } from "./section-heading"

export function Experience() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-4 py-24 md:px-6">
      <SectionHeading
        index="04"
        label="Runtime History"
        title="Where I've shipped"
        description="An interactive log of my professional roles. Expand any entry to see responsibilities, stack, achievements, and impact."
      />

      <div className="relative pl-8 md:pl-10">
        <div className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary/60 via-border to-transparent md:left-[15px]" />

        <div className="space-y-4">
          {experiences.map((exp, i) => {
            const isOpen = open === i
            return (
              <motion.div
                key={`${exp.company}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="relative"
              >
                <span
                  className={cn(
                    "absolute -left-8 top-5 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-background transition-colors md:-left-10",
                    isOpen ? "border-primary" : "border-border",
                  )}
                >
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full transition-colors",
                      isOpen ? "bg-primary" : "bg-muted-foreground/40",
                    )}
                  />
                </span>

                <div
                  className={cn(
                    "overflow-hidden rounded-xl border bg-card/60 backdrop-blur transition-colors",
                    isOpen ? "border-primary/40" : "border-border hover:border-primary/30",
                  )}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold">{exp.title}</h3>
                        <span className="rounded-md border border-border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {exp.type}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-primary">{exp.company}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
                        <span>{exp.period}</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 flex-shrink-0 text-muted-foreground transition-transform",
                        isOpen && "rotate-180 text-primary",
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-5 border-t border-border px-5 pb-5 pt-4">
                          <div>
                            <h4 className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                              Responsibilities
                            </h4>
                            <ul className="space-y-1.5">
                              {exp.responsibilities.map((r) => (
                                <li key={r} className="flex gap-2 text-sm text-muted-foreground">
                                  <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                                  {r}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                              <Sparkles className="h-3 w-3 text-primary" /> Achievements
                            </h4>
                            <ul className="space-y-1.5">
                              {exp.achievements.map((a) => (
                                <li key={a} className="flex gap-2 text-sm text-muted-foreground">
                                  <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                                  {a}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex items-start gap-2 rounded-lg border border-border bg-accent/30 p-3">
                            <TrendingUp className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                            <p className="text-sm text-accent-foreground">{exp.impact}</p>
                          </div>

                          <div>
                            <h4 className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                              <Cpu className="h-3 w-3 text-primary" /> Technologies
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                              {exp.technologies.map((t) => (
                                <span
                                  key={t}
                                  className="rounded-md border border-border bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
