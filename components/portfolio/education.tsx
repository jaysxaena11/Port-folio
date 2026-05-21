"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Calendar, MapPin } from "lucide-react"

const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Sanskriti University",
    location: "Mathura, Uttar Pradesh",
    period: "2023 - 2026",
    description:
      "Pursuing BCA with focus on software development, data structures, algorithms, database management, and data science. Active participation in coding competitions and tech events.",
    highlights: ["Full Stack Development", "Data Science", "Database Management", "Software Engineering"],
    current: true,
  },
  {
    degree: "12th Grade (Senior Secondary)",
    institution: "MLIC Amanpur",
    location: "Kasganj, Uttar Pradesh",
    period: "Completed 2023",
    description:
      "Completed senior secondary education with a strong foundation in Mathematics and Computer Science, building the academic base for a career in technology.",
    highlights: ["Mathematics", "Computer Science", "Problem Solving"],
    current: false,
  },
]

export function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="education" className="py-24 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              <span className="text-primary font-mono text-xl mr-2">02.</span>
              Education
            </h2>
            <div className="h-px bg-border flex-1 max-w-xs" />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent" />

            <div className="space-y-12">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="relative pl-20"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-6 top-2 w-5 h-5 rounded-full border-2 ${
                    edu.current
                      ? "border-primary bg-primary shadow-lg shadow-primary/50"
                      : "border-primary/50 bg-card"
                  }`}>
                    {edu.current && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-primary"
                        animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                  </div>

                  <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/30 transition-colors group">
                    {edu.current && (
                      <span className="inline-block bg-primary/10 text-primary text-xs font-mono px-3 py-1 rounded-full mb-3 border border-primary/20">
                        Currently Pursuing
                      </span>
                    )}
                    
                    <div className="flex items-start gap-3 mb-2">
                      <GraduationCap className="h-5 w-5 text-primary mt-1 shrink-0" />
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {edu.degree}
                      </h3>
                    </div>

                    <p className="text-primary font-semibold mb-1 ml-8">
                      {edu.institution}
                    </p>

                    <div className="flex flex-wrap gap-4 ml-8 mb-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {edu.location}
                      </span>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed ml-8 mb-4">
                      {edu.description}
                    </p>

                    <div className="flex flex-wrap gap-2 ml-8">
                      {edu.highlights.map((h) => (
                        <span
                          key={h}
                          className="bg-secondary text-muted-foreground text-xs px-3 py-1 rounded-full font-mono"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
