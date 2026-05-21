"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { X, Send, Bot, Minimize2 } from "lucide-react"

interface Message {
  id: number
  text: string
  isBot: boolean
  time: string
}

const botResponses: Record<string, string> = {
  hello: "Hey there! 👋 I'm Parth's AI assistant. I can tell you about his skills, projects, education, and how to get in touch. What would you like to know?",
  hi: "Hi! 👋 Great to meet you! I'm here to help you learn more about Parth Saxena. Ask me anything!",
  skills: "Parth is skilled in:\n• Frontend: HTML, CSS, JavaScript, React\n• Backend: Python, Java, Node.js, C\n• Data: NumPy, Pandas, Matplotlib, Power BI\n• Database: SQL, DBMS\n• Tools: Git, VS Code, Jupyter",
  projects: "Parth has built some cool projects:\n📚 Library Management System\n✅ Task Manager with Authentication\n📊 Data Visualization Dashboard\n🎓 Student Result Analysis\n🌐 This Portfolio Website\n\nCheck the Projects section for details!",
  education: "Parth is pursuing a Bachelor of Computer Applications (BCA) from Sanskriti University, Mathura, Uttar Pradesh (2023–2026). He's studying DSA, DBMS, Web Technologies, OOP with Java, and more!",
  contact: "You can reach Parth at:\n📧 jaysaxena616@gmail.com\n📱 +91-8445696114\n📍 Kasganj, Uttar Pradesh\n\nOr use the contact form on this page!",
  hire: "Parth is actively looking for opportunities! He's a motivated fresher developer seeking entry-level roles in software development or data analytics. Use the contact form or email him directly at jaysaxena616@gmail.com",
  resume: "Parth doesn't have a public resume download at the moment. The best way to get his details is to reach out directly at jaysaxena616@gmail.com or use the contact form on this page!",
  experience: "Parth has worked on freelance web projects, built data analytics solutions, and contributed to open-source projects. He's also completed online courses in Python, data science, and web development.",
  python: "Python is one of Parth's strongest skills! He uses it for data analysis, visualization with Matplotlib, data manipulation with Pandas, and exploring machine learning concepts.",
  data: "Parth is passionate about data analytics! He works with NumPy, Pandas, Matplotlib, Excel, and Power BI to analyze datasets and create meaningful visualizations.",
  default: "That's an interesting question! I'm not sure about that specific topic, but I can tell you about Parth's skills, projects, education, or how to contact him. What would you like to know?",
}

function getResponse(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes("hello") || lower.includes("hey")) return botResponses.hello
  if (lower.includes("hi")) return botResponses.hi
  if (lower.includes("skill") || lower.includes("tech") || lower.includes("know")) return botResponses.skills
  if (lower.includes("project") || lower.includes("built") || lower.includes("work")) return botResponses.projects
  if (lower.includes("education") || lower.includes("study") || lower.includes("university") || lower.includes("bca")) return botResponses.education
  if (lower.includes("contact") || lower.includes("reach") || lower.includes("email") || lower.includes("phone")) return botResponses.contact
  if (lower.includes("hire") || lower.includes("job") || lower.includes("opportunity") || lower.includes("available")) return botResponses.hire
  if (lower.includes("resume") || lower.includes("cv") || lower.includes("download")) return botResponses.resume
  if (lower.includes("experience") || lower.includes("work")) return botResponses.experience
  if (lower.includes("python")) return botResponses.python
  if (lower.includes("data") || lower.includes("analytics") || lower.includes("analysis")) return botResponses.data
  return botResponses.default
}

const quickReplies = ["Skills", "Projects", "Education", "Contact", "Hire Me"]

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! 👋 I'm Parth's AI assistant. Ask me about his skills, projects, education, or how to get in touch!",
      isBot: true,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const sendMessage = (text: string) => {
    if (!text.trim()) return

    const userMsg: Message = {
      id: Date.now(),
      text,
      isBot: false,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      const botMsg: Message = {
        id: Date.now() + 1,
        text: getResponse(text),
        isBot: true,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages((prev) => [...prev, botMsg])
      setIsTyping(false)
    }, 1000 + Math.random() * 800)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 ${isOpen ? "hidden" : "flex"} items-center justify-center`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Open AI Assistant"
      >
        <div className="relative">
          {/* Pulse rings */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ border: "2px solid rgba(0,245,255,0.4)" }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ border: "2px solid rgba(191,0,255,0.3)" }}
            animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
          />

          {/* Avatar button */}
          <div
            className="w-16 h-16 rounded-full overflow-hidden relative"
            style={{
              border: "2px solid rgba(0,245,255,0.5)",
              boxShadow: "0 0 25px rgba(0,245,255,0.4), 0 0 50px rgba(191,0,255,0.2)",
            }}
          >
            <Image
              src="/images/parth-ai-portrait.jpg"
              alt="AI Assistant"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
          </div>

          {/* Online indicator */}
          <div
            className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-emerald-400 border-2 border-background"
            style={{ boxShadow: "0 0 8px rgba(52,211,153,0.8)" }}
          />
        </div>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl overflow-hidden"
            style={{
              background: "rgba(8, 10, 20, 0.95)",
              backdropFilter: "blur(30px)",
              border: "1px solid rgba(0,245,255,0.2)",
              boxShadow: "0 0 40px rgba(0,245,255,0.15), 0 0 80px rgba(191,0,255,0.08)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 p-4 border-b border-white/5"
              style={{ background: "linear-gradient(135deg, rgba(0,245,255,0.08), rgba(191,0,255,0.08))" }}
            >
              <div className="relative">
                <div
                  className="w-10 h-10 rounded-full overflow-hidden"
                  style={{ border: "1.5px solid rgba(0,245,255,0.4)" }}
                >
                  <Image
                    src="/images/parth-ai-portrait.jpg"
                    alt="AI Assistant"
                    width={40}
                    height={40}
                    className="object-cover"
                  />
                </div>
                <div
                  className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border border-background"
                  style={{ boxShadow: "0 0 6px rgba(52,211,153,0.8)" }}
                />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-foreground">Parth&apos;s AI Assistant</div>
                <div className="text-xs text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  Online · Always here to help
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
                  aria-label="Minimize"
                >
                  <Minimize2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-muted-foreground hover:text-red-400 hover:bg-red-400/10 transition-all"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="h-72 overflow-y-auto p-4 space-y-3 scrollbar-thin">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.isBot ? "" : "flex-row-reverse"}`}
                >
                  {msg.isBot && (
                    <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0 mt-1">
                      <Image
                        src="/images/parth-ai-portrait.jpg"
                        alt="Bot"
                        width={28}
                        height={28}
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className={`max-w-[80%] ${msg.isBot ? "" : "items-end"} flex flex-col gap-1`}>
                    <div
                      className={`px-3 py-2 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                        msg.isBot
                          ? "rounded-tl-sm text-foreground"
                          : "rounded-tr-sm text-black"
                      }`}
                      style={
                        msg.isBot
                          ? { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }
                          : { background: "linear-gradient(135deg, #00f5ff, #0080ff)" }
                      }
                    >
                      {msg.text}
                    </div>
                    <span className="text-xs text-muted-foreground/50 px-1">{msg.time}</span>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-2 items-center"
                >
                  <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src="/images/parth-ai-portrait.jpg"
                      alt="Bot"
                      width={28}
                      height={28}
                      className="object-cover"
                    />
                  </div>
                  <div
                    className="px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1.5 items-center"
                    style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-cyan-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => sendMessage(reply)}
                  className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full border border-cyan-400/20 text-cyan-400/80 hover:bg-cyan-400/10 hover:border-cyan-400/40 transition-all duration-200"
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex gap-2 p-4 pt-2 border-t border-white/5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-foreground placeholder:text-muted-foreground/50 text-sm outline-none focus:border-cyan-400/40 transition-all"
              />
              <motion.button
                type="submit"
                disabled={!input.trim() || isTyping}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 rounded-xl disabled:opacity-40 transition-all"
                style={{
                  background: "linear-gradient(135deg, #00f5ff, #bf00ff)",
                  boxShadow: input.trim() ? "0 0 15px rgba(0,245,255,0.4)" : "none",
                }}
                aria-label="Send"
              >
                <Send className="h-4 w-4 text-black" />
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
