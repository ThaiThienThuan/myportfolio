import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ContentFrameProps {
  children: ReactNode
  className?: string
  variant?: "default" | "highlight" | "minimal"
}

export function ContentFrame({ children, className, variant = "default" }: ContentFrameProps) {
  return (
    <div
      className={cn(
        "relative",
        variant === "default" && "border border-primary/20 bg-background/80 backdrop-blur-sm p-6",
        variant === "highlight" && "border-2 border-primary/40 bg-primary/5 backdrop-blur-md p-8",
        variant === "minimal" && "border border-border bg-background/60 backdrop-blur-sm p-4",
        className,
      )}
    >
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />

      {/* Content with higher z-index than background */}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
