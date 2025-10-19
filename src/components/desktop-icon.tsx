"use client"

import { useDesktopStore } from "@/lib/store"
import { playSound } from "@/lib/sound"
import { useMediaQuery } from "@/hooks/use-media-query"

interface DesktopIconProps {
  id: string
  label: string
  icon: string
  title: string
  content: string
}

export function DesktopIcon({ id, label, icon, title, content }: DesktopIconProps) {
  const { openWindow, soundEnabled } = useDesktopStore()
  const isMobile = useMediaQuery("(max-width: 768px)")

  const handleDoubleClick = () => {
    playSound("open", soundEnabled)

    const size = isMobile
      ? { width: window.innerWidth - 16, height: window.innerHeight - 80 }
      : { width: 600, height: 400 }

    if (id === "terminal") {
      openWindow({
        id,
        title,
        icon,
        content,
        position: { x: 8, y: 60 },
        size: isMobile
          ? { width: window.innerWidth - 16, height: window.innerHeight - 100 }
          : { width: 700, height: 500 },
      })
    } else {
      openWindow({
        id,
        title,
        icon,
        content,
        position: { x: 8, y: 60 },
        size,
      })
    }
  }

  return (
    <div
      onDoubleClick={handleDoubleClick}
      className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-white/10 cursor-pointer transition group w-24 active:scale-95"
    >
      <div className="text-5xl group-hover:scale-110 transition duration-200 group-active:scale-95">{icon}</div>
      <span className="text-xs text-center text-muted-foreground group-hover:text-foreground transition">{label}</span>
    </div>
  )
}
