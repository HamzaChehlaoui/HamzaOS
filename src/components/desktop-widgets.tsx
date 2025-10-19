"use client"

import { ClockWidget } from "./widgets/clock-widget"
import { SystemStats } from "./widgets/system-stats"
import { GitHubWidget } from "./widgets/github-widget"
import { useMediaQuery } from "@/hooks/use-media-query"

export function DesktopWidgets() {
  const isMobile = useMediaQuery("(max-width: 768px)")

  if (isMobile) return null

  return (
    <div className="fixed bottom-20 right-4 w-64 space-y-3 pointer-events-auto z-10">
      <ClockWidget />
      <SystemStats />
      <GitHubWidget />
    </div>
  )
}
