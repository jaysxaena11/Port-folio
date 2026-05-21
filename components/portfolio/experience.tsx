"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Award, Star, Zap, BookOpen, Code2, Trophy } from "lucide-react"

const timeline = [
  {
    year: "2023",
    title: "Started BCA Journey",
    company: "Sanskriti University",
    description: "Began Bachelor of Computer Applications at Sanskriti University, Mathura. Dived deep into programming fundamentals, data structures, and web technologies.",
    icon: BookOpen,
    color: "cyan",
    tags: ["Java", "C", "HTML", "CSS"],
  },
  {
    year: "2023",
    title: "First Web Projects",
    company: "Self-Learning",
    description: "Built first web applications — Library Management System and Task Manager with User Authentication using HTML, CSS, and JavaScript.",
    icon: Code2,
    color: "purple",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    year: "2024",
    title: "Python & Data Science",
    company: "Online Courses",
    description: "Mastered Python programming and data science libraries. Completed projects in data visualization, analysis, and statistical modeling using NumPy, Pandas, and Matplotlib.",
    icon: Zap,
    color: "emerald",
    tags: ["Python", "NumPy", "Pandas", "Matplotlib"],
  },
  {
    year: "2024",
    title: "Full Stack Development",
    company: "Freelance Projects",
    description: "Started building full-stack web applications. Explored React, Node.js, and modern web development practices. Delivered custom solutions for clients.",
    icon: Star,
    color: "amber",
    tags: ["React", "Node.js", "SQL"],
  },
  {
    year: "2025",
    title: "AI & Machine Learning",
    company: "Continuous Learning",
    description: "Exploring machine learning fundamentals, AI concepts, and data analytics. Building projects that combine web development with data-driven insights.",
    icon: Trophy,
    color: "rose",
    tags: ["ML Basics", "Data Analytics", "Power BI"],
  },
  {
    year: "2026",
    title: "BCA Graduation (Expected)",
    company: "Sanskriti University",
    description: "Expected to complete Bachelor of Computer Applications with expertise in full-stack development, data analytics, and AI. Ready to contribute to the tech industry.",
    icon: Award,
    color: "violet",
    tags: ["Full Stack", "Data Science", "AI"],
  },
]

const colorMap: Record<string, { text: string; bg: string; border: string; glow: string }> = {
  cyan: { text: "text-cyan-400", bg: "bg-cyan-400/10", border: "border-cyan-400/30", glow: "rgba(0,245,255,0.4)" },
  purple: { text: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/30", glow: "rgba(191,0,255,0.4)" },
  emerald: { text: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/30", glow: "rgba(52,211,153,0.4)" },
  amber: { text: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/30", glow: "rgba(251,191,36,0.4)" },
  rose: { text: "text-rose-400", bg: "bg-rose-400/10", border: "border-rose-400/30", glow: "rgba(251,113,133,0.4)" },
  violet: { text: "text-violet-400", bg: "bg-violet-400/10", border: "border-violet-400/30", glow: "rgba(167,139,250,0.4)" },
}

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="experience" className="py-28 px-6 relative overflow-hidden" ref={ref}>
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, rgba(191,0,255,0.06) 0%, transparent 70%)" }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="text-cyan-400 font-mono text-sm">04.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">My Journey</h2>
          <div className="h-px bg-gradient-to-r from-border to-transparent flex-1 max-w-sm" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground mb-16 max-w-2xl"
        >
          A timeline of my growth as a developer — from first lines of code to building full-stack applications.
        </motion.p>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/50 via-purple-500/30 to-transparent" />

          <div className="space-y-12">
            {timeline.map((item, idx) => {
              const colors = colorMap[item.color]
              const isLeft = idx % 2 === 0

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 pl-14 md:pl-0 ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 group relative overflow-hidden"
                      style={{ boxShadow: `0 0 0 1px ${colors.glow.replace("0.4", "0.1")}` }}
                    >
                      {/* Hover glow */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                        style={{ background: `radial-gradient(circle at 50% 0%, ${colors.glow.replace("0.4", "0.06")} 0%, transparent 70%)` }}
                      />

                      <div className={`flex items-center gap-3 mb-3 ${isLeft ? "md:justify-end" : ""}`}>
                        <span className={`text-xs font-mono px-2 py-1 rounded-full ${colors.bg} ${colors.text} ${colors.border} border`}>
                          {item.year}
                        </span>
                        <span className="text-xs text-muted-foreground">{item.company}</span>
                      </div>

                      <h3 className={`text-lg font-bold text-foreground mb-2 ${colors.text} group-hover:opacity-90 transition-opacity`}>
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.description}</p>

                      <div className={`flex flex-wrap gap-2 ${isLeft ? "md:justify-end" : ""}`}>
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Center Icon */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-6 z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: idx * 0.12 + 0.3, type: "spring" }}
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${colors.bg} border ${colors.border}`}
                      style={{ boxShadow: `0 0 15px ${colors.glow}` }}
                    >
                      <item.icon className={`h-5 w-5 ${colors.text}`} />
                    </motion.div>
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
