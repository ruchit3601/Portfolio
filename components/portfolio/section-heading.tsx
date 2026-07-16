"use client"

import { motion } from "framer-motion"

interface SectionHeadingProps {
  index: string
  label: string
  title: string
  description?: string
}

export function SectionHeading({ index, label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-primary"
      >
        <span className="text-muted-foreground">{index}</span>
        <span className="h-px w-8 bg-primary/40" />
        <span>{label}</span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-4xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
