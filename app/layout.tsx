import type React from "react"
import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

export const metadata: Metadata = {
  title: "Ruchit Chudasama — AI, Cloud & Full-Stack Engineer",
  description:
    "The interactive portfolio of Ruchit Chudasama, a software engineer specializing in artificial intelligence, cloud infrastructure, and full-stack development.",
  keywords: [
    "Ruchit Chudasama",
    "Software Engineer",
    "AI Developer",
    "Full Stack Engineer",
    "Cloud Engineer",
    "Portfolio",
  ],
  authors: [{ name: "Ruchit Chudasama" }],
  openGraph: {
    title: "Ruchit Chudasama — AI, Cloud & Full-Stack Engineer",
    description:
      "An AI-operating-system inspired portfolio showcasing projects, experience, and skills in AI, cloud, and full-stack engineering.",
    type: "website",
  },
  generator: "Next.js",
}

export const viewport: Viewport = {
  themeColor: "#050810",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${GeistSans.variable} ${GeistMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
