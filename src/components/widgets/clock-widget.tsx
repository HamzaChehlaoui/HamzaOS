"use client"

import { useEffect, useState } from "react"

export function ClockWidget() {
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" }))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-slate-700/50 p-3 rounded border border-slate-600 text-center">
      <div className="font-mono text-lg text-blue-400">{time}</div>
      <div className="text-xs text-muted-foreground mt-1">{new Date().toLocaleDateString()}</div>
    </div>
  )
}
