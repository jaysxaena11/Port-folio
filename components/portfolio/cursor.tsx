"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [follower, setFollower] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const updateFollower = (e: MouseEvent) => {
      setTimeout(() => {
        setFollower({ x: e.clientX, y: e.clientY })
      }, 80)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.style.cursor === "pointer"
      ) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    window.addEventListener("mousemove", updatePosition)
    window.addEventListener("mousemove", updateFollower)
    window.addEventListener("mouseover", handleMouseOver)

    return () => {
      window.removeEventListener("mousemove", updatePosition)
      window.removeEventListener("mousemove", updateFollower)
      window.removeEventListener("mouseover", handleMouseOver)
    }
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="custom-cursor w-3 h-3 rounded-full"
        style={{
          left: position.x - 6,
          top: position.y - 6,
          background: isHovering
            ? "rgba(191, 0, 255, 0.9)"
            : "rgba(0, 245, 255, 0.9)",
          boxShadow: isHovering
            ? "0 0 10px rgba(191, 0, 255, 0.8)"
            : "0 0 10px rgba(0, 245, 255, 0.8)",
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Follower ring */}
      <motion.div
        className="custom-cursor w-8 h-8 rounded-full border"
        style={{
          left: follower.x - 16,
          top: follower.y - 16,
          borderColor: isHovering
            ? "rgba(191, 0, 255, 0.5)"
            : "rgba(0, 245, 255, 0.4)",
        }}
        animate={{
          scale: isHovering ? 1.8 : 1,
          opacity: isHovering ? 0.6 : 0.4,
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  )
}
