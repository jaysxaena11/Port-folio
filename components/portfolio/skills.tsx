"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const skillCategories = [
  {
    title: "Frontend",
    color: "from-cyan-500 to-blue-500",
    glow: "rgba(0,245,255,0.3)",
    skills: [
      { name: "HTML5", level: 90, icon: "🌐" },
      { name: "CSS3", level: 85, icon: "🎨" },
      { name: "JavaScript", level: 80, icon: "⚡" },
      { name: "React", level: 65, icon: "⚛️" },
    ],
  },
  {
    title: "Backend",
    color: "from-purple-500 to-pink-500",
    glow: "rgba(191,0,255,0.3)",
    skills: [
      { name: "Node.js", level: 60, icon: "🟢" },
      { name: "Python", level: 85, icon: "🐍" },
      { name: "Java", level: 80, icon: "☕" },
      { name: "C", level: 75, icon: "⚙️" },
    ],
  },
  {
    title: "Data & Analytics",
    color: "from-emerald-500 to-teal-500",
    glow: "rgba(16,185,129,0.3)",
    skills: [
      { name: "Data Analytics", level: 82, icon: "📊" },
      { name: "NumPy / Pandas", level: 82, icon: "🔢" },
      { name: "Matplotlib", level: 78, icon: "📈" },
      { name: "Excel / Power BI", level: 80, icon: "📉" },
    ],
  },
  {
    title: "Database & Tools",
    color: "from-amber-500 to-orange-500",
    glow: "rgba(245,158,11,0.3)",
    skills: [
      { name: "SQL", level: 80, icon: "🗄️" },
      { name: "Git / GitHub", level: 82, icon: "🔧" },
      { name: "DBMS", level: 82, icon: "💾" },
      { name: "VS Code", level: 90, icon: "💻" },
    ],
  },
  {
    title: "Core Concepts",
    color: "from-rose-500 to-red-500",
    glow: "rgba(244,63,94,0.3)",
    skills: [
      { name: "OOP", level: 85, icon: "🏗️" },
      { name: "DSA", level: 78, icon: "🌳" },
      { name: "SDLC", level: 80, icon: "🔄" },
      { name: "Machine Learning", level: 55, icon: "🤖" },
    ],
  },
  {
    title: "Soft Skills",
    color: "from-violet-500 to-indigo-500",
    glow: "rgba(139,92,246,0.3)",
    skills: [
      { name: "Problem Solving", level: 90, icon: "🧩" },
      { name: "Team Collaboration", level: 88, icon: "🤝" },
      { name: "Quick Learner", level: 92, icon: "⚡" },
      { name: "Attention to Detail", level: 87, icon: "🔍" },
    ],
  },
]

function SkillBar({ name, level, icon, delay, glow }: {
  name: string; level: number; icon: string; delay: number; glow: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-foreground/80 flex items-center gap-2">
          <span>{icon}</span>
          {name}
        </span>
        <span className="text-xs font-mono" style={{ color: glow.replace("0.3", "0.9") }}>
          {level}%
        </span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${glow.replace("0.3", "0.8")}, ${glow.replace("0.3", "0.4")})`,
            boxShadow: `0 0 8px ${glow}`,
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.4, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  )
}

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="skills" className="py-28 px-6 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(0,245,255,0.03) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="text-cyan-400 font-mono text-sm">02.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Skills & Technologies</h2>
          <div className="h-px bg-gradient-to-r from-border to-transparent flex-1 max-w-sm" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground mb-12 max-w-2xl"
        >
          A comprehensive overview of my technical skills and proficiency levels across different domains.
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Card glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 0%, ${category.glow.replace("0.3", "0.06")} 0%, transparent 70%)` }}
              />

              {/* Top gradient line */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${category.glow.replace("0.3", "0.8")}, transparent)` }}
              />

              {/* Title */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-2 h-8 rounded-full"
                  style={{ background: `linear-gradient(180deg, ${category.glow.replace("0.3", "0.9")}, transparent)` }}
                />
                <h3
                  className={`text-lg font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}
                >
                  {category.title}
                </h3>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <SkillBar
                    key={skill.name}
                    {...skill}
                    delay={catIdx * 0.1 + skillIdx * 0.08}
                    glow={category.glow}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
