"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react"

const technologies = [
  "Java", "Python", "C", "HTML5", "CSS3",
  "JavaScript", "NumPy", "Pandas", "Matplotlib",
  "Data Visualization", "OOP", "DBMS",
]

const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Sanskriti University, Mathura",
    period: "2023 – 2026 (Pursuing)",
    courses: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Web Technologies", "Software Engineering", "OOP with Java"],
  },
  {
    degree: "Senior Secondary (12th Grade)",
    institution: "Mlic, Amanpur, Kasganj",
    period: "2023",
    courses: [],
  },
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="about" className="py-28 px-6 relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none opacity-30"
        style={{ background: "radial-gradient(circle, rgba(191,0,255,0.06) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-cyan-400 font-mono text-sm">01.</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">About Me</h2>
          <div className="h-px bg-gradient-to-r from-border to-transparent flex-1 max-w-sm" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Text Content */}
          <div className="lg:col-span-3 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground leading-relaxed text-base"
            >
              Hello! I&apos;m{" "}
              <span className="text-cyan-400 font-semibold">Parth Saxena</span>, a motivated
              and detail-oriented fresher Software Developer with a solid foundation in
              object-oriented programming, full-stack web development,{" "}
              <span className="text-purple-400 font-medium">Data Science</span>, and{" "}
              <span className="text-cyan-400 font-medium">Data Analytics</span>.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground leading-relaxed text-base"
            >
              I&apos;m proficient in building{" "}
              <span className="text-purple-400 font-medium">interactive, user-centric web applications</span>{" "}
              with clean, maintainable code, as well as analyzing complex datasets to extract
              meaningful insights using tools like{" "}
              <span className="text-cyan-400 font-medium">Python, Pandas, NumPy, and Matplotlib</span>.
              I have a strong passion for turning raw data into actionable decisions.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground leading-relaxed text-base"
            >
              My goal is to bridge the gap between{" "}
              <span className="text-purple-400 font-medium">software development</span> and{" "}
              <span className="text-cyan-400 font-medium">data-driven decision making</span> — building
              smart applications that are not just functional, but powered by intelligent insights.
              I believe in continuous learning and staying ahead of the curve in both tech and analytics.
            </motion.p>

            {/* Info Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4"
            >
              {[
                { icon: MapPin, label: "Location", value: "Kasganj, Uttar Pradesh" },
                { icon: GraduationCap, label: "Education", value: "BCA – Sanskriti University" },
                { icon: Calendar, label: "Availability", value: "Open to Opportunities" },
                { icon: Award, label: "Languages", value: "Hindi (Native) · English (Pro)" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="glass rounded-xl p-4 border border-white/5 hover:border-cyan-400/20 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-400/10 group-hover:bg-cyan-400/15 transition-colors">
                      <item.icon className="h-4 w-4 text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">{item.label}</div>
                      <div className="text-sm text-foreground font-medium">{item.value}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
            >
              <p className="text-sm text-muted-foreground mb-3 font-mono">Technologies I work with:</p>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + i * 0.04 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-3 py-1 text-xs font-mono rounded-full border border-cyan-400/20 text-cyan-400/80 bg-cyan-400/5 hover:bg-cyan-400/10 hover:border-cyan-400/40 transition-all duration-200 cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Image + Education */}
          <div className="lg:col-span-2 space-y-8">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={isInView ? { opacity: 1, scale: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative group"
            >
              <div
                className="relative rounded-2xl overflow-hidden aspect-square"
                style={{
                  border: "1px solid rgba(0,245,255,0.2)",
                  boxShadow: "0 0 30px rgba(0,245,255,0.1)",
                }}
              >
                <Image
                  src="/images/parth-ai-portrait.jpg"
                  alt="Parth Saxena"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                <div className="absolute inset-0 holographic opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-400 rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-purple-500 rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-purple-500 rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cyan-400 rounded-br-lg" />
            </motion.div>

            {/* Education Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-cyan-400" />
                Education
              </h3>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 + i * 0.15 }}
                    className="glass rounded-xl p-4 border border-white/5 hover:border-cyan-400/20 transition-all duration-300"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0" style={{ boxShadow: "0 0 6px rgba(0,245,255,0.8)" }} />
                      <div>
                        <div className="text-sm font-semibold text-foreground">{edu.degree}</div>
                        <div className="text-xs text-cyan-400/80 mt-0.5">{edu.institution}</div>
                        <div className="text-xs text-muted-foreground mt-0.5 font-mono">{edu.period}</div>
                        {edu.courses.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {edu.courses.slice(0, 3).map((c) => (
                              <span key={c} className="text-xs px-2 py-0.5 rounded bg-white/5 text-muted-foreground">
                                {c}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
