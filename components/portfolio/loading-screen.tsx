"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const [loadingText, setLoadingText] = useState("Initializing...")

  const loadingSteps = [
    "Initializing...",
    "Loading assets...",
    "Compiling portfolio...",
    "Launching experience...",
  ]

  useEffect(() => {
    let step = 0
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 25 + 5
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(() => setIsLoading(false), 400)
          return 100
        }
        step = Math.floor((next / 100) * loadingSteps.length)
        setLoadingText(loadingSteps[Math.min(step, loadingSteps.length - 1)])
        return next
      })
    }, 300)

    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background overflow-hidden"
        >
          {/* Grid background */}
          <div className="absolute inset-0 grid-bg opacity-30" />

          {/* Animated orbs */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(0,245,255,0.15) 0%, transparent 70%)" }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(191,0,255,0.15) 0%, transparent 70%)" }}
            animate={{ scale: [1.3, 1, 1.3], opacity: [1, 0.5, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          {/* Logo / Name */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 text-center mb-12"
          >
            <motion.div
              className="text-6xl md:text-8xl font-bold mb-4"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="gradient-text">PS</span>
            </motion.div>
            <div className="text-muted-foreground font-mono text-sm tracking-widest uppercase">
              Parth Saxena
            </div>
          </motion.div>

          {/* Progress bar */}
          <div className="relative z-10 w-64 md:w-80">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-mono text-muted-foreground">{loadingText}</span>
              <span className="text-xs font-mono text-primary">{Math.round(progress)}%</span>
            </div>
            <div className="h-1 bg-border rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: "linear-gradient(90deg, #00f5ff, #bf00ff)",
                  width: `${progress}%`,
                  boxShadow: "0 0 10px rgba(0,245,255,0.8)",
                }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Scanning dots */}
          <motion.div className="relative z-10 flex gap-2 mt-8">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-primary"
                animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
