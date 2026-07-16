import { CursorGlow } from "@/components/portfolio/cursor-glow"
import { GridBackground } from "@/components/portfolio/grid-background"
import { LoadingScreen } from "@/components/portfolio/loading-screen"
import { Nav } from "@/components/portfolio/nav"
import { Hero } from "@/components/portfolio/hero"
import { About } from "@/components/portfolio/about"
import { SkillsMatrix } from "@/components/portfolio/skills-matrix"
import { Projects } from "@/components/portfolio/projects"
import { Experience } from "@/components/portfolio/experience"
import { GithubDashboard } from "@/components/portfolio/github-dashboard"
import { Education } from "@/components/portfolio/education"
import { AiAssistant } from "@/components/portfolio/ai-assistant"
import { Contact } from "@/components/portfolio/contact"
import { Footer } from "@/components/portfolio/footer"

export default function Page() {
  return (
    <>
      <LoadingScreen />
      <CursorGlow />
      <GridBackground />
      <Nav />
      <main className="relative">
        <Hero />
        <About />
        <SkillsMatrix />
        <Projects />
        <Experience />
        <GithubDashboard />
        <Education />
        <AiAssistant />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
