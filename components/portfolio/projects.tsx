"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Github, ExternalLink } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "Library Management System",
    description:
      "A comprehensive, responsive Library Management System that allows users to browse, search, and manage books efficiently. Features include book categorization, search functionality, and a user-friendly interface with responsive design for all devices.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/parthsaxena",
    live: "#",
    featured: true,
    image: "/images/project-library.png",
    color: "from-cyan-500/20 to-blue-500/20",
    glow: "rgba(0,245,255,0.2)",
    emoji: "📚",
  },
  {
    title: "Task Manager with User Authentication",
    description:
      "A secure task management application with complete user authentication. Users can register, login, create, update, and delete tasks. Features include protected routes, session management, task categorization, priority levels, and a clean dashboard.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/parthsaxena",
    live: "#",
    featured: true,
    image: "/images/project-taskmanager.png",
    color: "from-purple-500/20 to-pink-500/20",
    glow: "rgba(191,0,255,0.2)",
    emoji: "✅",
  },
  {
    title: "Data Visualization Dashboard",
    description: "Interactive charts and graphs built with Python and Matplotlib for analyzing real-world datasets with insightful visual representations.",
    tech: ["Python", "Matplotlib", "Pandas"],
    github: "https://github.com/parthsaxena",
    featured: false,
    color: "from-emerald-500/20 to-teal-500/20",
    glow: "rgba(16,185,129,0.2)",
    emoji: "📊",
  },
  {
    title: "Student Result Analysis",
    description: "Data analysis project using NumPy and Pandas to process and visualize student performance data with statistical insights.",
    tech: ["Python", "NumPy", "Pandas"],
    github: "https://github.com/parthsaxena",
    featured: false,
    color: "from-amber-500/20 to-orange-500/20",
    glow: "rgba(245,158,11,0.2)",
    emoji: "🎓",
  },
  {
    title: "Portfolio Website",
    description: "This very portfolio site built with Next.js, Tailwind CSS, and Framer Motion — featuring glassmorphism, particle effects, and premium animations.",
    tech: ["Next.js", "Tailwind", "Framer Motion"],
    github: "https://github.com/parthsaxena",
    live: "#",
    featured: false,
    color: "from-violet-500/20 to-indigo-500/20",
    glow: "rgba(139,92,246,0.2)",
    emoji: "🌐",
  },
  {
    title: "DBMS Mini Project",
    description: "A database management project implementing full CRUD operations with normalized database design and optimized SQL queries.",
    tech: ["SQL", "DBMS", "Java"],
    github: "https://github.com/parthsaxena",
    featured: false,
    color: "from-rose-500/20 to-red-500/20",
    glow: "rgba(244,63,94,0.2)",
    emoji: "🗄️",
  },
]

const featured = projects.filter((p) => p.featured)
const others = projects.filter((p) => !p.featured)

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  return (
    <section id="projects" className="py-28 px-6 relative overflow-hidden" ref={ref}>
      <div
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="text-cyan-400 font-mono text-sm">03.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Things I&apos;ve Built</h2>
          <div className="h-px bg-gradient-to-r from-border to-transparent flex-1 max-w-sm" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground mb-16 max-w-2xl"
        >
          A selection of projects I&apos;ve built — from web applications to data analytics tools.
        </motion.p>

        {/* Featured Projects */}
        <div className="space-y-16 mb-20">
          {featured.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className={`grid md:grid-cols-12 gap-6 items-center ${idx % 2 === 1 ? "md:text-right" : ""}`}
            >
              {/* Project Image */}
              <div className={`md:col-span-7 ${idx % 2 === 1 ? "md:col-start-6 md:row-start-1" : ""}`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-2xl overflow-hidden aspect-video group"
                  style={{
                    border: `1px solid ${project.glow}`,
                    boxShadow: `0 0 30px ${project.glow}`,
                  }}
                >
                  <Image
                    src={project.image!}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/20 to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
                  {/* Glow overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `linear-gradient(135deg, ${project.glow.replace("0.2", "0.08")}, transparent)` }}
                  />
                </motion.div>
              </div>

              {/* Content */}
              <div
                className={`md:col-span-6 md:row-start-1 relative z-10 ${
                  idx % 2 === 1 ? "md:col-start-1" : "md:col-start-6"
                }`}
              >
                <p className="text-cyan-400 font-mono text-xs mb-2 tracking-widest uppercase">Featured Project</p>
                <h3 className="text-2xl font-bold text-foreground mb-4 hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <div
                  className="glass rounded-xl p-5 mb-4 border border-white/5"
                  style={{ boxShadow: `0 0 20px ${project.glow}` }}
                >
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                </div>
                <div className={`flex flex-wrap gap-3 text-xs font-mono mb-4 ${idx % 2 === 1 ? "md:justify-end" : ""}`}>
                  {project.tech.map((t) => (
                    <span key={t} className="text-cyan-400/70">{t}</span>
                  ))}
                </div>
                <div className={`flex gap-4 ${idx % 2 === 1 ? "md:justify-end" : ""}`}>
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.1 }}
                    className="text-muted-foreground hover:text-cyan-400 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="h-5 w-5" />
                  </motion.a>
                  {project.live && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3, scale: 1.1 }}
                      className="text-muted-foreground hover:text-cyan-400 transition-colors"
                      aria-label="Live Preview"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-xl font-semibold text-center text-foreground mb-8"
        >
          Other Noteworthy Projects
        </motion.h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {others.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.6 + idx * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              onHoverStart={() => setHoveredIdx(idx)}
              onHoverEnd={() => setHoveredIdx(null)}
              className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 group relative overflow-hidden flex flex-col"
              style={{
                boxShadow: hoveredIdx === idx ? `0 0 30px ${project.glow}` : "none",
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ background: `radial-gradient(circle at 50% 0%, ${project.glow.replace("0.2", "0.08")} 0%, transparent 70%)` }}
              />

              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl">{project.emoji}</div>
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-cyan-400 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-cyan-400 transition-colors"
                      aria-label="Live"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              <h4 className="text-base font-semibold text-foreground mb-2 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">{project.description}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2 py-0.5 rounded-full bg-white/5 text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
