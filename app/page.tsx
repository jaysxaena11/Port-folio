import { Header } from "@/components/portfolio/header"
import { Hero } from "@/components/portfolio/hero"
import { About } from "@/components/portfolio/about"
import { Skills } from "@/components/portfolio/skills"
import { Projects } from "@/components/portfolio/projects"
import { Experience } from "@/components/portfolio/experience"
import { Contact } from "@/components/portfolio/contact"
import { Footer } from "@/components/portfolio/footer"
import { LoadingScreen } from "@/components/portfolio/loading-screen"
import { Chatbot } from "@/components/portfolio/chatbot"
import { CustomCursor } from "@/components/portfolio/cursor"

export default function HomePage() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <main className="min-h-screen bg-background overflow-x-hidden">
        <Header />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
        <Chatbot />
      </main>
    </>
  )
}
