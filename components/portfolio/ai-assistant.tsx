"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Send, Bot, User } from "lucide-react"
import { aiSuggestions, getAssistantResponse, profile } from "@/lib/portfolio-data"
import { SectionHeading } from "./section-heading"

interface Message {
  id: number
  role: "user" | "assistant"
  content: string
  typing?: boolean
}

let idCounter = 1

export function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "assistant",
      content: `Hi, I'm ${profile.firstName}'s portfolio assistant. Ask me anything about his projects, skills, or experience — or tap a prompt below.`,
    },
  ])
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages])

  const typeOut = (full: string) => {
    const msgId = idCounter++
    setMessages((prev) => [...prev, { id: msgId, role: "assistant", content: "", typing: true }])
    let i = 0
    const step = () => {
      i += Math.max(1, Math.round(full.length / 90))
      const slice = full.slice(0, i)
      setMessages((prev) => prev.map((m) => (m.id === msgId ? { ...m, content: slice } : m)))
      if (i < full.length) {
        setTimeout(step, 16)
      } else {
        setMessages((prev) => prev.map((m) => (m.id === msgId ? { ...m, content: full, typing: false } : m)))
        setBusy(false)
      }
    }
    setTimeout(step, 400)
  }

  const send = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || busy) return
    setMessages((prev) => [...prev, { id: idCounter++, role: "user", content: trimmed }])
    setInput("")
    setBusy(true)
    typeOut(getAssistantResponse(trimmed))
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing && e.keyCode !== 229) {
      e.preventDefault()
      send(input)
    }
  }

  return (
    <section id="assistant" className="relative mx-auto max-w-6xl px-4 py-24 md:px-6">
      <SectionHeading
        index="07"
        label="Neural Interface"
        title="Ask my AI assistant"
        description="A simulated assistant trained on my background. Curious recruiters and collaborators can interrogate my profile in natural language."
      />

      <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-primary">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-medium">ruchit.ai</p>
              <p className="font-mono text-[10px] text-muted-foreground">assistant · online</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-primary">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" /> live
          </span>
        </div>

        <div ref={scrollRef} className="max-h-[380px] space-y-4 overflow-y-auto p-5">
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <span
                className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg border border-border ${
                  m.role === "user" ? "bg-secondary text-foreground" : "bg-background text-primary"
                }`}
              >
                {m.role === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
              </span>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "rounded-tr-sm bg-primary text-primary-foreground"
                    : "rounded-tl-sm border border-border bg-background text-foreground"
                }`}
              >
                {m.content}
                {m.typing && <span className="animate-blink text-primary">▍</span>}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-border p-4">
          <AnimatePresence>
            {messages.length <= 2 && (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-3 flex flex-wrap gap-2"
              >
                {aiSuggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    disabled={busy}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:opacity-50"
                  >
                    {s}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 focus-within:border-primary/50">
            <span className="font-mono text-sm text-primary">{">"}</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              disabled={busy}
              placeholder="Ask about Ruchit..."
              aria-label="Ask the assistant a question"
              className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-50"
            />
            <button
              onClick={() => send(input)}
              disabled={busy || !input.trim()}
              aria-label="Send message"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-opacity hover:bg-primary/90 disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
