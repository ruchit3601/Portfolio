"use client"

import { useMemo } from "react"
import { motion } from "framer-motion"
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"
import { GitFork, Star, Users, GitCommit, ExternalLink, Trophy, Award } from "lucide-react"
import { codingStats, awards, profile } from "@/lib/portfolio-data"
import { SectionHeading } from "./section-heading"

const statCards = [
  { icon: GitFork, label: "Repositories", value: codingStats.github.repos },
  { icon: Star, label: "Stars Earned", value: codingStats.github.stars },
  { icon: Users, label: "Followers", value: codingStats.github.followers },
  { icon: GitCommit, label: "Contributions", value: codingStats.github.contributions },
]

function ContributionGraph() {
  const cells = useMemo(() => Array.from({ length: 7 * 26 }, () => Math.floor(Math.random() * 5)), [])
  const shades = ["bg-secondary", "bg-primary/20", "bg-primary/40", "bg-primary/70", "bg-primary"]
  return (
    <div className="overflow-x-auto pb-1">
      <div className="grid grid-flow-col grid-rows-7 gap-1" style={{ minWidth: "max-content" }}>
        {cells.map((c, i) => (
          <span key={i} className={`h-2.5 w-2.5 rounded-[2px] ${shades[c]}`} />
        ))}
      </div>
    </div>
  )
}

export function GithubDashboard() {
  return (
    <section id="github" className="relative mx-auto max-w-6xl px-4 py-24 md:px-6">
      <SectionHeading
        index="05"
        label="Telemetry"
        title="Coding analytics"
        description="A live-style snapshot of my open-source activity and competitive programming footprint across platforms."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Stat cards + contribution graph */}
        <div className="space-y-4 lg:col-span-2">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {statCards.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="rounded-xl border border-border bg-card/60 p-4 backdrop-blur"
              >
                <s.icon className="mb-3 h-4 w-4 text-primary" />
                <div className="text-2xl font-semibold tabular-nums">{s.value.toLocaleString()}</div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-xl border border-border bg-card/60 p-5 backdrop-blur"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold">Contribution Activity</h3>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                @ruchit3601 <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <ContributionGraph />
            <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[10px] text-muted-foreground">
              less
              {["bg-secondary", "bg-primary/20", "bg-primary/40", "bg-primary/70", "bg-primary"].map((c) => (
                <span key={c} className={`h-2.5 w-2.5 rounded-[2px] ${c}`} />
              ))}
              more
            </div>
          </motion.div>
        </div>

        {/* Top languages donut */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="rounded-xl border border-border bg-card/60 p-5 backdrop-blur"
        >
          <h3 className="mb-2 text-sm font-semibold">Top Languages</h3>
          <div className="relative mx-auto h-40 w-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={codingStats.topLanguages}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={52}
                  outerRadius={72}
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {codingStats.topLanguages.map((l) => (
                    <Cell key={l.name} fill={l.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-semibold">{codingStats.topLanguages.length}</span>
              <span className="font-mono text-[10px] uppercase text-muted-foreground">langs</span>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {codingStats.topLanguages.map((l) => (
              <div key={l.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: l.color }} />
                  {l.name}
                </span>
                <span className="font-mono tabular-nums text-foreground">{l.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Competitive platforms */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {codingStats.platforms.map((p, i) => (
          <motion.a
            key={p.name}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="group rounded-xl border border-border bg-card/60 p-4 backdrop-blur transition-colors hover:border-primary/40"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{p.name}</span>
              <ExternalLink className="h-3.5 w-3.5 text-muted-foreground transition-colors group-hover:text-primary" />
            </div>
            <div className="mt-2 text-lg font-semibold text-primary">{p.metric}</div>
            <div className="text-xs text-muted-foreground">{p.detail}</div>
          </motion.a>
        ))}
      </div>

      {/* Achievements */}
      <div className="mt-12">
        <h3 className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <Trophy className="h-4 w-4 text-primary" /> competitive achievements
        </h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((a, i) => (
            <motion.div
              key={`${a.title}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="flex gap-3 rounded-xl border border-border bg-card/60 p-4 backdrop-blur"
            >
              <Award className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
              <div>
                <p className="text-sm font-medium leading-snug">{a.title}</p>
                <p className="mt-0.5 font-mono text-xs text-primary">{a.rank}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{a.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
