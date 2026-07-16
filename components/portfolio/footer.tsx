"use client"

import { Github, Linkedin, Mail, Code2, ArrowUp } from "lucide-react"
import { profile } from "@/lib/portfolio-data"

const socials = [
  { icon: Github, href: profile.links.github, label: "GitHub" },
  { icon: Linkedin, href: profile.links.linkedin, label: "LinkedIn" },
  { icon: Code2, href: profile.links.leetcode, label: "LeetCode" },
  { icon: Mail, href: profile.links.email, label: "Email" },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2 font-mono text-sm text-foreground">
            <span className="text-accent">{"//"}</span>
            <span>{profile.name}</span>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{profile.tagline}</p>
          <p className="font-mono text-xs text-muted-foreground/70">
            {"> built with Next.js · React · Framer Motion · Tailwind CSS"}
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <div className="flex items-center gap-3">
            {socials.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 text-muted-foreground transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              )
            })}
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            back to top
          </button>
        </div>
      </div>

      <div className="border-t border-border/40">
        <div className="mx-auto max-w-6xl px-6 py-5">
          <p className="text-center font-mono text-xs text-muted-foreground/60">
            © {new Date().getFullYear()} {profile.name}. Designed & engineered as an AI-inspired experience.
          </p>
        </div>
      </div>
    </footer>
  )
}
