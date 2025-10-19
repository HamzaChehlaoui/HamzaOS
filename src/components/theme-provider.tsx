"use client"

import type React from "react"

import { useEffect } from "react"
import { useDesktopStore } from "@/lib/store"

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useDesktopStore()

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute("data-theme", theme)

    // Apply theme-specific styles
    if (theme === "neon") {
      root.style.setProperty("--primary", "rgb(0, 255, 255)")
      root.style.setProperty("--accent", "rgb(255, 0, 255)")
    } else if (theme === "matrix") {
      root.style.setProperty("--primary", "rgb(0, 255, 0)")
      root.style.setProperty("--accent", "rgb(0, 200, 0)")
    } else if (theme === "light") {
      root.style.setProperty("--primary", "rgb(59, 130, 246)")
      root.style.setProperty("--accent", "rgb(168, 85, 247)")
    } else {
      root.style.setProperty("--primary", "rgb(59, 130, 246)")
      root.style.setProperty("--accent", "rgb(168, 85, 247)")
    }
  }, [theme])

  return <>{children}</>
}
