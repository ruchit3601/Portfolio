"use client"

import { motion } from "framer-motion"
import { GraduationCap, Trophy, MapPin } from "lucide-react"
import { SectionHeading } from "./section-heading"
import { education, awards } from "@/lib/portfolio-data"

export function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeading index="06" label="credentials" title="Education & Achievements" />

      <div className="mt-14 grid gap-10 lg:grid-cols-5">
        {/* Education */}
        <div className="lg:col-span-3 space-y-5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <GraduationCap className="h-4 w-4 text-accent" />
            education.log
          </div>
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-xl border border-border/60 bg-card/40 p-6 backdrop-blur-sm transition-colors hover:border-accent/40"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-balance font-medium text-foreground">{edu.degree}</h3>
                  <p className="mt-1 text-sm text-accent">{edu.institution}</p>
                </div>
                <div className="rounded-md border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">
                  CGPA {edu.cgpa}
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs text-muted-foreground">
                <span>{edu.period}</span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {edu.location}
                </span>
              </div>
              <ul className="mt-4 space-y-1.5">
                {edu.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Awards */}
        <div className="lg:col-span-2 space-y-5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <Trophy className="h-4 w-4 text-accent" />
            competitive.awards
          </div>
          <div className="grid gap-3">
            {awards.map((award, i) => (
              <motion.div
                key={award.title + award.rank}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="rounded-lg border border-border/60 bg-card/40 p-4 transition-colors hover:border-accent/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <h4 className="text-sm font-medium text-foreground">{award.title}</h4>
                  <span className="shrink-0 font-mono text-xs text-accent">{award.rank}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{award.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
