"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Instagram, Twitter, Mail, MessageCircle, ArrowUp } from "lucide-react"

const socialLinks = [
  { icon: Github, href: "https://github.com/jaysxaena11", label: "GitHub", color: "#ffffff" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/parth-saxena-6622a2291", label: "LinkedIn", color: "#0077b5" },
  { icon: Instagram, href: "https://www.instagram.com/jay___saxena", label: "Instagram", color: "#e1306c" },
  { icon: Twitter, href: "https://x.com/Jaysaxena616", label: "Twitter/X", color: "#1da1f2" },
  { icon: Mail, href: "mailto:jaysaxena616@gmail.com", label: "Email", color: "#00f5ff" },
  { icon: MessageCircle, href: "https://wa.me/918445696114", label: "WhatsApp", color: "#25d366" },
]

function BackToTop() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <motion.button
      onClick={scrollToTop}
      whileHover={{ scale: 1.1, y: -3 }}
      whileTap={{ scale: 0.9 }}
      className="p-3 rounded-xl border border-cyan-400/20 text-cyan-400 hover:bg-cyan-400/10 transition-all duration-300"
      style={{ boxShadow: "0 0 15px rgba(0,245,255,0.1)" }}
      aria-label="Back to top"
    >
      <ArrowUp className="h-5 w-5" />
    </motion.button>
  )
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center top, rgba(0,245,255,0.03) 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 py-10 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="text-center md:text-left">
            <div className="text-xl font-bold font-mono gradient-text mb-1">{"<Parth />"}</div>
            <p className="text-xs text-muted-foreground">Full Stack Developer & Data Analytics Enthusiast</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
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
          </div>

          {/* Back to Top */}
          <BackToTop />
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()}{" "}
            <span className="text-cyan-400">Parth Saxena</span>. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground font-mono text-center">
            Built with{" "}
            <span className="text-cyan-400">Next.js</span> ·{" "}
            <span className="text-purple-400">Tailwind CSS</span> ·{" "}
            <span className="text-cyan-400">Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
