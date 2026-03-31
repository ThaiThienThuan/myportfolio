"use client"

import { type ReactNode, useState } from "react"
import { IntroSequence } from "@/components/intro-sequence"
import { Navbar } from "@/components/navbar"
import { PageTransition } from "@/components/page-transition"
import { motion } from "framer-motion"
import dynamic from "next/dynamic"
const CircuitBackground = dynamic(
  () => import("@/components/circuit-background"),
  { ssr: false }
)
export function LayoutWrapper({ children }: { children: ReactNode }) {
  const [showContent, setShowContent] = useState(false)
  return (
    <>
      <IntroSequence onComplete={() => setShowContent(true)} />
      <CircuitBackground />

      {showContent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <Navbar />
          <div className="min-h-screen selection:bg-primary selection:text-primary-foreground">
            <PageTransition>{children}</PageTransition>
          </div>

          {/* Footer */}
          <footer className="relative z-10 py-8 px-4 border-t border-border bg-background text-center text-[10px] font-mono tracking-widest text-muted-foreground uppercase">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
              <p>© 2025 THÁI THIÊN THUẬN | [SYSTEM_STABLE]</p>
              <p>DEPLOYMENT_ACTIVE // NODE_VN_HCM</p>
            </div>
          </footer>
        </motion.div>
      )}
    </>
  )
}
