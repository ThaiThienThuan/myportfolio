"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useI18n } from "@/lib/i18n"

export function IntroSequence({ onComplete }: { onComplete: () => void }) {
  const [bootLogs, setBootLogs] = useState<string[]>([])
  const [phase, setPhase] = useState<"boot" | "scan" | "name" | "slogan" | "complete">("boot")
  const [scanProgress, setScanProgress] = useState(0)
  const [screenShake, setScreenShake] = useState(false)
  const { t } = useI18n()
  const nameRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (phase === "boot") {
      const logs = [
        "INITIALIZING SYSTEM CORE...",
        "CONNECTING TO NETWORK GATEWAY...",
        "LOADING ENCRYPTION MODULES...",
        "AUTHENTICATING USER: THÁI THIÊN THUẬN",
        "ACCESS GRANTED.",
        "01001000 01000101 01001100 01001100 01001111",
        "SYNCING CIRCUIT OVERLAY...",
        "READY.",
      ]

      let currentLog = 0
      const interval = setInterval(() => {
        if (currentLog < logs.length) {
          setBootLogs((prev) => [...prev, logs[currentLog]])
          currentLog++
        } else {
          clearInterval(interval)
          setTimeout(() => setPhase("scan"), 200)
        }
      }, 80)

      return () => clearInterval(interval)
    }
  }, [phase])

  useEffect(() => {
    if (phase === "scan") {
      const interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setTimeout(() => setPhase("name"), 100)
            return 100
          }
          return prev + 0.6 // ~170 ticks for 1.7 seconds
        })
      }, 10)

      return () => clearInterval(interval)
    } else if (phase === "name") {
      setTimeout(() => setPhase("slogan"), 800)
    } else if (phase === "slogan") {
      setScreenShake(true)
      setTimeout(() => setScreenShake(false), 600)
      setTimeout(() => {
        setPhase("complete")
        onComplete()
      }, 1000)
    }
  }, [phase, onComplete])

  return (
    <AnimatePresence>
      {phase !== "complete" && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black font-mono text-xs md:text-sm overflow-hidden ${
            screenShake ? "screen-shake" : ""
          }`}
        >
          {/* Boot Phase */}
          {phase === "boot" && (
            <div className="w-full max-w-2xl px-6 text-[#00FFFF]">
              {bootLogs.map((log, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.1 }}
                  className="mb-1"
                >
                  <span className="mr-2 opacity-50">{">"}</span>
                  {log}
                </motion.div>
              ))}
              <motion.span
                animate={{ opacity: [0, 1] }}
                transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY }}
                className="inline-block w-2 h-4 bg-[#00FFFF]"
              />
            </div>
          )}

          {/* Scan Phase - Scanline reveals name */}
          {(phase === "scan" || phase === "name") && (
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
              {/* Background name (hidden) */}
              <h1
                ref={nameRef}
                className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-[#00FFFF] opacity-0 select-none px-4 text-center leading-tight"
              >
                {t("home.title")}
              </h1>

              {/* Revealed portion (clipped by scanline) */}
              <div
                className="absolute inset-0 flex items-center justify-center overflow-hidden"
                style={{
                  clipPath: `inset(0 0 ${100 - scanProgress}% 0)`,
                }}
              >
                <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-[#00FFFF] neon-glow glitch select-none px-4 text-center leading-tight">
                  {t("home.title")}
                </h1>
              </div>

              {/* Scanline */}
              {phase === "scan" && (
                <div
                  className="absolute left-0 w-full h-1 bg-[#00FFFF] shadow-[0_0_20px_#00FFFF] transition-all duration-75 ease-linear"
                  style={{ top: `${scanProgress}%` }}
                />
              )}
            </div>
          )}

          {/* Slogan Phase - Extreme glitch with screen shake */}
          {phase === "slogan" && (
            <div className="text-center px-4">
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-[#00FFFF] neon-glow mb-8 px-4 leading-tight">
                {t("home.title")}
              </h1>
              <motion.p
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-base sm:text-lg md:text-2xl text-[#00FFFF] tracking-widest uppercase font-bold glitch-extreme"
              >
                {t("home.slogan")}
              </motion.p>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
