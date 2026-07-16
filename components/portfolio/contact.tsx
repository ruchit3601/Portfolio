"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Download, Send, Check } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { profile } from "@/lib/portfolio-data"
import { SectionHeading } from "./section-heading"

const channels = [
  { icon: Mail, label: "Email", value: profile.email, href: profile.links.email },
  { icon: Linkedin, label: "LinkedIn", value: "in/ruchit-chudasama", href: profile.links.linkedin },
  { icon: Github, label: "GitHub", value: "@ruchit3601", href: profile.links.github },
  { icon: Download, label: "Resume", value: "download.pdf", href: profile.links.resume },
]

export function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    toast({
      title: "Transmission sent",
      description: `Thanks ${data.get("name") || "there"} — I'll respond to ${data.get("email") || "you"} shortly.`,
    })
    setSent(true)
    e.currentTarget.reset()
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-4 py-24 md:px-6">
      <SectionHeading
        index="07"
        label="Establish Connection"
        title="Let's build something"
        description="Whether you're hiring, collaborating, or just curious — open a channel. I read every message."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        {/* Channels */}
        <div className="space-y-3">
          {channels.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group flex items-center gap-4 rounded-xl border border-border bg-card/60 p-4 backdrop-blur transition-colors hover:border-primary/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-primary transition-transform group-hover:scale-105">
                <c.icon className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{c.label}</p>
                <p className="text-sm font-medium">{c.value}</p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Terminal form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
            </div>
            <span className="font-mono text-xs text-muted-foreground">~/contact — bash</span>
            <span className="w-10" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-5 font-mono text-sm">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs text-primary">
                $ whoami<span className="text-muted-foreground"> --name</span>
              </label>
              <input
                id="name"
                name="name"
                required
                placeholder="Your name"
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/50"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs text-primary">
                $ echo<span className="text-muted-foreground"> $EMAIL</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@domain.com"
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/50"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-xs text-primary">
                $ cat<span className="text-muted-foreground"> message.txt</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Tell me about the opportunity or idea..."
                className="w-full resize-none rounded-lg border border-border bg-background px-3 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/50"
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {sent ? (
                <>
                  <Check className="h-4 w-4" /> Sent
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" /> ./send_message.sh
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
