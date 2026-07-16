"use client"

import { motion } from "framer-motion"
import { Briefcase, GraduationCap, Crosshair, Sparkles, CircleCheck, MapPin } from "lucide-react"
import { profile, experiences, education } from "@/lib/portfolio-data"
import { SectionHeading } from "./section-heading"

const scanCards = [
  {
    icon: Briefcase,
    label: "Experience",
    value: `${profile.experienceYears} years`,
    detail: "Internships & full-time roles across AI, cloud & full-stack.",
  },
  {
    icon: GraduationCap,
    label: "Education",
    value: "PG Diploma + B.Eng",
    detail: "Full Stack Software Development · Computer Engineering.",
  },
  {
    icon: Crosshair,
    label: "Current Focus",
    value: profile.currentFocus,
    detail: "Bridging applied AI with production-grade systems.",
  },
  {
    icon: Sparkles,
    label: "Interests",
    value: profile.interests.slice(0, 2).join(" · "),
    detail: profile.interests.slice(2).join(" · "),
  },
  {
    icon: CircleCheck,
    label: "Availability",
    value: profile.availability,
    detail: "Actively exploring new roles and collaborations.",
  },
  {
    icon: MapPin,
    label: "Location",
    value: profile.location,
    detail: "Open to hybrid & remote opportunities.",
  },
]

// Combine experience + education into a chronological career timeline
const timeline = [
  { year: "2024–2025", title: education[0].degree, place: education[0].institution, kind: "education" as const },
  {
    year: experiences[0].period,
    title: experiences[0].title,
    place: experiences[0].company,
    kind: "work" as const,
  },
  {
    year: experiences[1].period,
    title: experiences[1].title,
    place: experiences[1].company,
    kind: "work" as const,
  },
  { year: "2020–2023", title: education[1].degree, place: education[1].institution, kind: "education" as const },
  {
    year: experiences[2].period,
    title: experiences[2].title,
    place: experiences[2].company,
    kind: "work" as const,
  },
]

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-4 py-24 md:px-6">
      <SectionHeading
        index="01"
        label="Profile Scan"
        title="A systems thinker across the full stack"
        description="Running a diagnostic on who I am as an engineer. I build products end to end — from AI-assisted features and cloud infrastructure to polished, accessible interfaces."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {scanCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="group relative overflow-hidden rounded-xl border border-border bg-card/60 p-5 backdrop-blur transition-colors hover:border-primary/40"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="mb-4 flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-primary">
                <card.icon className="h-4 w-4" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {card.label}
              </span>
            </div>
            <div className="text-pretty text-base font-medium leading-snug">{card.value}</div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{card.detail}</p>
          </motion.div>
        ))}
      </div>

      {/* Career timeline */}
      <div className="mt-16">
        <h3 className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="text-primary">//</span> career timeline
        </h3>
        <div className="relative pl-6">
          <div className="absolute left-0 top-1 h-full w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />
          <div className="space-y-6">
            {timeline.map((item, i) => (
              <motion.div
                key={`${item.title}-${i}`}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="relative"
              >
                <span className="absolute -left-6 top-1.5 flex h-3 w-3 -translate-x-1/2 items-center justify-center">
                  <span className="h-3 w-3 rounded-full border-2 border-primary bg-background" />
                </span>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                  <span className="font-mono text-xs text-primary">{item.year}</span>
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.place}
                      <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground/70">
                        {item.kind}
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
