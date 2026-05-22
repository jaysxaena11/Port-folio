"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Mail, MapPin, Phone, Send, Github, Linkedin, Instagram, Twitter, MessageCircle, CheckCircle } from "lucide-react"

const socialLinks = [
  { icon: Github, href: "https://github.com/jaysxaena11", label: "GitHub", color: "#ffffff", bg: "rgba(255,255,255,0.05)" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/parth-saxena-6622a2291", label: "LinkedIn", color: "#0077b5", bg: "rgba(0,119,181,0.1)" },
  { icon: Instagram, href: "https://www.instagram.com/jay___saxena", label: "Instagram", color: "#e1306c", bg: "rgba(225,48,108,0.1)" },
  { icon: Twitter, href: "https://x.com/Jaysaxena616", label: "Twitter/X", color: "#1da1f2", bg: "rgba(29,161,242,0.1)" },
  { icon: Mail, href: "mailto:jaysaxena616@gmail.com", label: "Email", color: "#00f5ff", bg: "rgba(0,245,255,0.1)" },
  { icon: MessageCircle, href: "https://wa.me/918445696114", label: "WhatsApp", color: "#25d366", bg: "rgba(37,211,102,0.1)" },
]

const contactInfo = [
  { icon: Mail, label: "Email", value: "jaysaxena616@gmail.com", href: "mailto:jaysaxena616@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91-8445696114", href: "tel:+918445696114" },
  { icon: MapPin, label: "Location", value: "Kasganj, Uttar Pradesh, India", href: "#" },
]

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [formState, setFormState] = useState({ name: "", email: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formState.name.trim()) newErrors.name = "Name is required"
    if (!formState.email.trim()) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) newErrors.email = "Invalid email"
    if (!formState.message.trim()) newErrors.message = "Message is required"
    return newErrors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setErrors({})
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1800))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({ name: "", email: "", message: "" })
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="py-28 px-6 relative overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center bottom, rgba(0,245,255,0.04) 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 font-mono text-sm mb-3 tracking-widest">05. WHAT&apos;S NEXT?</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            I&apos;m currently looking for new opportunities. Whether you have a question,
            want to collaborate, or just want to say hi — my inbox is always open!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact Info + Social */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            {/* Contact Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, i) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5 hover:border-cyan-400/20 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-xl bg-cyan-400/10 group-hover:bg-cyan-400/15 transition-colors">
                    <info.icon className="h-5 w-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">{info.label}</div>
                    <div className="text-sm text-foreground font-medium">{info.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4 font-mono tracking-widest uppercase">
                Connect With Me
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.08 }}
                    whileHover={{ scale: 1.08, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl border border-white/5 hover:border-white/10 transition-all duration-300 group"
                    style={{ background: social.bg }}
                    aria-label={social.label}
                  >
                    <social.icon
                      className="h-5 w-5 transition-all duration-300"
                      style={{ color: social.color }}
                    />
                    <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                      {social.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <div
              className="glass rounded-2xl p-8 border border-white/5 relative overflow-hidden"
              style={{ boxShadow: "0 0 40px rgba(0,245,255,0.05)" }}
            >
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400/40 rounded-tl-2xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-purple-500/40 rounded-br-2xl" />

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                  >
                    <CheckCircle className="h-16 w-16 text-cyan-400 mb-4" style={{ filter: "drop-shadow(0 0 10px rgba(0,245,255,0.6))" }} />
                  </motion.div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground text-sm">Thanks for reaching out. I&apos;ll get back to you soon!</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-foreground mb-6">Send a Message</h3>

                  {/* Name */}
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block font-mono">Your Name</label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Parth Saxena"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-foreground placeholder:text-muted-foreground/50 text-sm outline-none transition-all duration-300 focus:border-cyan-400/50 focus:bg-white/8 ${
                        errors.name ? "border-red-500/50" : "border-white/10"
                      }`}
                      style={{ backdropFilter: "blur(10px)" }}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block font-mono">Email Address</label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-foreground placeholder:text-muted-foreground/50 text-sm outline-none transition-all duration-300 focus:border-cyan-400/50 focus:bg-white/8 ${
                        errors.email ? "border-red-500/50" : "border-white/10"
                      }`}
                      style={{ backdropFilter: "blur(10px)" }}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block font-mono">Message</label>
                    <textarea
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Hi Parth, I'd love to work with you on..."
                      rows={5}
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-foreground placeholder:text-muted-foreground/50 text-sm outline-none transition-all duration-300 focus:border-cyan-400/50 focus:bg-white/8 resize-none ${
                        errors.message ? "border-red-500/50" : "border-white/10"
                      }`}
                      style={{ backdropFilter: "blur(10px)" }}
                    />
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-70"
                    style={{
                      background: isSubmitting
                        ? "rgba(0,245,255,0.2)"
                        : "linear-gradient(135deg, #00f5ff, #bf00ff)",
                      color: isSubmitting ? "rgba(0,245,255,0.8)" : "#000",
                      boxShadow: isSubmitting ? "none" : "0 0 25px rgba(0,245,255,0.4)",
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          className="w-4 h-4 border-2 border-cyan-400/50 border-t-cyan-400 rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
