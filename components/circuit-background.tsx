"use client"

import { useEffect, useRef} from "react"
import { useTheme } from "next-themes"
interface Line {
  x: number
  y: number
  vx: number
  vy: number
  history: { x: number; y: number }[]
  color: string
  id: number
  canSplit: boolean
  splitCooldown: number
  pulsePhase: number
  isDiagonal: boolean
}

interface Pulse {
  lineId: number
  position: number
  speed: number
  intensity: number
}

interface Node {
  x: number
  y: number
  connections: number[]
}

export default function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme: currentTheme } = useTheme()
  const linesRef = useRef<Line[]>([])
  const pulsesRef = useRef<Pulse[]>([])
  const nodesRef = useRef<Node[]>([])
  const nextIdRef = useRef(0)
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    const lineCount = 12
    const stepSize = 3.5
    const trailLength = 60
    const gridSize = 40

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initLines()
    }

    const initLines = () => {
      linesRef.current = []
      pulsesRef.current = []
      nodesRef.current = []
      nextIdRef.current = 0
      const isDark = currentTheme  === "dark"
      const color = isDark ? "#00FFFF" : "#333333"

      for (let i = 0; i < lineCount; i++) {
        linesRef.current.push(createLine(color))
      }
    }

    const createLine = (color: string): Line => {
      const side = Math.random() < 0.5 ? 0 : 1 // 0: Left, 1: Right
      let x, y, vx, vy

      if (side === 0) {
        x = -20
        y = Math.floor(Math.random() * (canvas.height / gridSize)) * gridSize
        vx = stepSize
        vy = 0
      } else {
        x = canvas.width + 20
        y = Math.floor(Math.random() * (canvas.height / gridSize)) * gridSize
        vx = -stepSize
        vy = 0
      }

      return {
        x,
        y,
        vx,
        vy,
        history: [],
        color,
        id: nextIdRef.current++,
        canSplit: true,
        splitCooldown: 100,
        pulsePhase: Math.random() * Math.PI * 2,
        isDiagonal: false,
      }
    }

    const attemptSplit = (line: Line): Line | null => {
      if (!line.canSplit || line.splitCooldown > 0 || line.isDiagonal) return null
      if (Math.random() < 0.005) {
        const turnDirection = Math.random() < 0.5 ? 1 : -1
        const speed = Math.abs(line.vx) || stepSize

        const newLine: Line = {
          x: line.x,
          y: line.y,
          vx: line.vx * 0.707,
          vy: speed * 0.707 * turnDirection,
          history: [{ x: line.x, y: line.y }],
          color: line.color,
          id: nextIdRef.current++,
          canSplit: false,
          splitCooldown: 200,
          pulsePhase: Math.random() * Math.PI * 2,
          isDiagonal: true,
        }

        line.splitCooldown = 200
        return newLine
      }
      return null
    }

    const attemptMerge = (lines: Line[]): number[] => {
      const toRemove: number[] = []

      for (let i = 0; i < lines.length; i++) {
        for (let j = i + 1; j < lines.length; j++) {
          const line1 = lines[i]
          const line2 = lines[j]

          const dx = line1.x - line2.x
          const dy = line1.y - line2.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < gridSize * 1.5) {
            const angle1 = Math.atan2(line1.vy, line1.vx)
            const angle2 = Math.atan2(line2.vy, line2.vx)
            const angleDiff = Math.abs(angle1 - angle2)

            if (angleDiff < Math.PI / 4 || angleDiff > (7 * Math.PI) / 4) {
              if (Math.random() < 0.015 && !toRemove.includes(j)) {
                toRemove.push(j)
                line1.canSplit = true

                nodesRef.current.push({
                  x: Math.round(line1.x / gridSize) * gridSize,
                  y: Math.round(line1.y / gridSize) * gridSize,
                  connections: [line1.id],
                })
              }
            }
          }
        }
      }

      return toRemove
    }

    const updateLine = (line: Line) => {
      line.history.push({ x: line.x, y: line.y })
      if (line.history.length > trailLength) {
        line.history.shift()
      }

      line.x += line.vx
      line.y += line.vy
      line.pulsePhase += 0.05

      if (line.splitCooldown > 0) line.splitCooldown--

      if (line.isDiagonal) {
        if (Math.random() < 0.02) {
          line.vx = line.vx > 0 ? stepSize : -stepSize
          line.vy = 0
          line.isDiagonal = false
        }
      } else {
        if (Math.random() < 0.01) {
          const turnDirection = Math.random() < 0.5 ? 1 : -1
          line.vx = line.vx > 0 ? stepSize * 0.707 : -stepSize * 0.707
          line.vy = stepSize * 0.707 * turnDirection
          line.isDiagonal = true
        }
      }

      if (line.x < -100 || line.x > canvas.width + 100 || line.y < -100 || line.y > canvas.height + 100) {
        const newLine = createLine(line.color)
        Object.assign(line, newLine)
      }
    }

    const updatePulses = () => {
      pulsesRef.current = pulsesRef.current.filter((pulse) => {
        pulse.position += pulse.speed
        const line = linesRef.current.find((l) => l.id === pulse.lineId)
        return line && pulse.position < line.history.length
      })

      if (Math.random() < 0.02 && linesRef.current.length > 0) {
        const randomLine = linesRef.current[Math.floor(Math.random() * linesRef.current.length)]
        pulsesRef.current.push({
          lineId: randomLine.id,
          position: 0,
          speed: 1.5 + Math.random(),
          intensity: 0.8 + Math.random() * 0.4,
        })
      }
    }

    const draw = () => {
      const isDark = currentTheme  === "dark"

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (isDark) {
        ctx.fillStyle = "rgba(10, 14, 16, 1)"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }

      const newLines: Line[] = []
      linesRef.current.forEach((line) => {
        const splitLine = attemptSplit(line)
        if (splitLine) newLines.push(splitLine)
        updateLine(line)
      })
      linesRef.current.push(...newLines)

      const toRemove = attemptMerge(linesRef.current)
      linesRef.current = linesRef.current.filter((_, idx) => !toRemove.includes(idx))

      if (linesRef.current.length > 25) linesRef.current.shift()

      updatePulses()

      linesRef.current.forEach((line) => {
        ctx.beginPath()
        if (line.history.length > 0) {
          ctx.moveTo(line.history[0].x, line.history[0].y)
          for (let i = 1; i < line.history.length; i++) {
            ctx.lineTo(line.history[i].x, line.history[i].y)
          }
        }
        ctx.lineTo(line.x, line.y)

        ctx.lineWidth = 1.5
        if (isDark) {
          ctx.strokeStyle = "rgba(0, 255, 255, 0.4)"
          ctx.shadowBlur = 4
          ctx.shadowColor = "#00FFFF"
        } else {
          ctx.strokeStyle = "rgba(51, 51, 51, 0.3)"
          ctx.shadowBlur = 0
        }
        ctx.stroke()

        ctx.beginPath()
        const lastPoint = line.history[line.history.length - 1] || { x: line.x, y: line.y }
        ctx.moveTo(lastPoint.x, lastPoint.y)
        ctx.lineTo(line.x, line.y)
        ctx.lineWidth = 2.5
        ctx.strokeStyle = line.color
        if (isDark) {
          ctx.shadowBlur = 10
          ctx.shadowColor = line.color
        }
        ctx.stroke()
        ctx.shadowBlur = 0
      })

      if (isDark) {
        pulsesRef.current.forEach((pulse) => {
          const line = linesRef.current.find((l) => l.id === pulse.lineId)
          if (!line || pulse.position >= line.history.length) return

          const point = line.history[Math.floor(pulse.position)]
          if (!point) return

          ctx.beginPath()
          ctx.arc(point.x, point.y, 4, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(0, 255, 255, ${pulse.intensity})`
          ctx.shadowBlur = 25
          ctx.shadowColor = "#00FFFF"
          ctx.fill()
          ctx.shadowBlur = 0
        })
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    window.addEventListener("resize", resizeCanvas)
    resizeCanvas()
    draw()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [currentTheme ])
  
  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ filter: currentTheme  === "dark" ? "blur(0.5px)" : "none" }}
    />
  )
}
