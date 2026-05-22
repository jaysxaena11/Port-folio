"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Github, Linkedin, Mail, ChevronDown, Instagram, ExternalLink, Twitter } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useEffect, useState, useRef } from "react"

const socialLinks = [
  { icon: Github, href: "https://github.com/jaysxaena11", label: "GitHub", color: "#ffffff" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/parth-saxena-6622a2291", label: "LinkedIn", color: "#0077b5" },
  { icon: Instagram, href: "https://www.instagram.com/jay___saxena", label: "Instagram", color: "#e1306c" },
  { icon: Twitter, href: "https://x.com/Jaysaxena616", label: "Twitter/X", color: "#1da1f2" },
  { icon: Mail, href: "mailto:jaysaxena616@gmail.com", label: "Email", color: "#00f5ff" },
]

const roles = [
  "Full Stack Developer",
  "Data Analytics Enthusiast",
  "AI & Tech Lover",
  "Python Programmer",
  "Future AI Engineer",
]

function TypingEffect() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(currentRole.slice(0, text.length + 1))
          if (text.length === currentRole.length) {
            setTimeout(() => setIsDeleting(true), 2200)
          }
        } else {
          setText(currentRole.slice(0, text.length - 1))
          if (text.length === 0) {
            setIsDeleting(false)
            setRoleIndex((prev) => (prev + 1) % roles.length)
          }
        }
      },
      isDeleting ? 40 : 90
    )
    return () => clearTimeout(timeout)
  }, [text, isDeleting, roleIndex])

  return (
    <span className="gradient-text">
      {text}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ repeat: Infinity, duration: 0.7 }}
        className="inline-block w-0.5 h-8 md:h-10 bg-cyan-400 ml-1 align-middle"
        style={{ boxShadow: "0 0 8px rgba(0,245,255,0.8)" }}
      />
    </span>
  )
}

function ParticleField() {
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: 10 + Math.random() * 20,
    delay: Math.random() * 8,
    color: Math.random() > 0.5 ? "rgba(0,245,255,0.4)" : "rgba(191,0,255,0.4)",
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
          animate={{
            y: [0, -80, 0],
            x: [0, Math.random() * 40 - 20, 0],
            opacity: [0, 0.8, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

function StatsCounter() {
  const stats = [
    { label: "Projects Built", value: 6, suffix: "+" },
    { label: "Technologies", value: 12, suffix: "+" },
    { label: "Months Coding", value: 18, suffix: "+" },
    { label: "Cups of Coffee", value: 500, suffix: "+" },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 + i * 0.1 }}
          className="glass rounded-xl p-4 text-center border border-white/5 hover:border-cyan-400/20 transition-all duration-300"
        >
          <CountUp end={stat.value} suffix={stat.suffix} />
          <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  )
}

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(false)

  useEffect(() => {
    if (ref.current) return
    ref.current = true
    let start = 0
    const duration = 2000
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [end])

  return (
    <div className="text-2xl font-bold gradient-text-blue">
      {count}{suffix}
    </div>
  )
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef })
  const y = useTransform(scrollYProgress, [0, 1], [0, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center relative px-6 pt-20 overflow-hidden grid-bg"
    >
      <ParticleField />

      {/* Background orbs */}
      <motion.div
        className="absolute top-1/4 -left-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,245,255,0.08) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(191,0,255,0.08) 0%, transparent 70%)" }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.8, 0.5, 0.8] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <motion.div style={{ y, opacity }} className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3"
            >
              <div className="h-px w-12 bg-gradient-to-r from-cyan-400 to-transparent" />
              <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase">
                Hello World, I&apos;m
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-none"
            >
              <span className="shimmer-text">Parth</span>
              <br />
              <span className="text-foreground/90">Saxena.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl lg:text-3xl font-semibold min-h-[2.5rem] md:min-h-[3rem]"
            >
              <TypingEffect />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground text-base md:text-lg max-w-lg leading-relaxed"
            >
              A passionate{" "}
              <span className="text-cyan-400 font-medium">BCA student at Sanskriti University</span>{" "}
              building the future with code. I craft{" "}
              <span className="text-purple-400 font-medium">full-stack applications</span>,
              analyze data, and explore the frontiers of{" "}
              <span className="text-cyan-400 font-medium">AI & machine learning</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              {/* Hire Me */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="#contact"
                  className="relative inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm overflow-hidden group"
                  style={{
                    background: "linear-gradient(135deg, #00f5ff, #bf00ff)",
                    boxShadow: "0 0 25px rgba(0,245,255,0.4)",
                  }}
                >
                  <span className="text-black">Hire Me</span>
                </Link>
              </motion.div>

              {/* View Projects */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="#projects"
                  className="relative inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm overflow-hidden group"
                  style={{
                    background: "linear-gradient(135deg, rgba(0,245,255,0.15), rgba(191,0,255,0.15))",
                    border: "1px solid rgba(0,245,255,0.4)",
                    boxShadow: "0 0 20px rgba(0,245,255,0.2)",
                  }}
                >
                  <ExternalLink className="h-4 w-4 text-cyan-400" />
                  <span className="relative z-10 text-cyan-400">View Projects</span>
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "linear-gradient(135deg, rgba(0,245,255,0.2), rgba(191,0,255,0.2))" }}
                  />
                </Link>
              </motion.div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-5 pt-2"
            >
              <span className="text-xs text-muted-foreground font-mono">FOLLOW ME</span>
              <div className="h-px w-8 bg-border" />
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ y: -4, scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-muted-foreground transition-all duration-300"
                  style={{ "--hover-color": social.color } as React.CSSProperties}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.color = social.color
                    ;(e.currentTarget as HTMLElement).style.filter = `drop-shadow(0 0 6px ${social.color})`
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.color = ""
                    ;(e.currentTarget as HTMLElement).style.filter = ""
                  }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </motion.div>

            {/* Stats */}
            <StatsCounter />
          </div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            className="hidden lg:flex justify-center items-center"
          >
            <div className="relative">
              {/* Outer rotating ring */}
              <motion.div
                className="absolute -inset-8 rounded-full"
                style={{
                  border: "1px solid rgba(0,245,255,0.15)",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              >
                {[0, 90, 180, 270].map((deg) => (
                  <div
                    key={deg}
                    className="absolute w-3 h-3 rounded-full"
                    style={{
                      background: "rgba(0,245,255,0.8)",
                      boxShadow: "0 0 8px rgba(0,245,255,0.8)",
                      top: "50%",
                      left: "50%",
                      transform: `rotate(${deg}deg) translateX(calc(50% + 8px)) translateY(-50%)`,
                    }}
                  />
                ))}
              </motion.div>

              {/* Middle rotating ring */}
              <motion.div
                className="absolute -inset-16 rounded-full"
                style={{ border: "1px dashed rgba(191,0,255,0.15)" }}
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              >
                {[45, 135, 225, 315].map((deg) => (
                  <div
                    key={deg}
                    className="absolute w-2 h-2 rounded-full"
                    style={{
                      background: "rgba(191,0,255,0.7)",
                      boxShadow: "0 0 6px rgba(191,0,255,0.7)",
                      top: "50%",
                      left: "50%",
                      transform: `rotate(${deg}deg) translateX(calc(50% + 16px)) translateY(-50%)`,
                    }}
                  />
                ))}
              </motion.div>

              {/* Glow behind image */}
              <motion.div
                className="absolute inset-0 rounded-full blur-3xl"
                style={{ background: "radial-gradient(circle, rgba(0,245,255,0.25) 0%, rgba(191,0,255,0.15) 50%, transparent 70%)" }}
                animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              {/* Profile Image */}
              <motion.div
                className="relative w-80 h-80 rounded-full overflow-hidden"
                style={{
                  border: "2px solid rgba(0,245,255,0.3)",
                  boxShadow: "0 0 40px rgba(0,245,255,0.3), 0 0 80px rgba(191,0,255,0.15), inset 0 0 40px rgba(0,245,255,0.05)",
                }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src="/images/parth-ai-portrait.jpg"
                  alt="Parth Saxena - Full Stack Developer"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-cyan-400/5" />
              </motion.div>

              {/* Floating tech badges */}
              {[
                { label: "React", pos: { top: "-8%", left: "75%" }, delay: 0 },
                { label: "Python", pos: { top: "35%", left: "-18%" }, delay: 0.5 },
                { label: "Data AI", pos: { top: "82%", left: "70%" }, delay: 1 },
                { label: "Node.js", pos: { top: "75%", left: "-10%" }, delay: 1.5 },
              ].map((badge) => (
                <motion.div
                  key={badge.label}
                  className="absolute glass rounded-full px-3 py-1.5 text-xs font-mono text-cyan-400 border border-cyan-400/20 whitespace-nowrap"
                  style={{
                    ...badge.pos,
                    boxShadow: "0 0 10px rgba(0,245,255,0.15)",
                  }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: badge.delay, ease: "easeInOut" }}
                >
                  {badge.label}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground font-mono tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-cyan-400/60"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}
