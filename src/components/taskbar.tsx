"use client"

import { useDesktopStore } from "@/lib/store"
import { useEffect, useState } from "react"

export function Taskbar() {
  const { windows, minimizeWindow } = useDesktopStore()
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const openWindows = windows.filter((w) => !w.isMinimized)

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-slate-900 to-slate-800 border-t border-border px-4 py-2 flex items-center justify-between text-white text-sm">
      <div className="flex gap-2">
        {openWindows.map((window) => (
          <button
            key={window.id}
            onClick={() => minimizeWindow(window.id)}
            className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded transition text-xs truncate max-w-32"
          >
            {window.icon} {window.title}
          </button>
        ))}
      </div>
      <div className="text-xs text-muted-foreground">{time}</div>
    </div>
  )
}
