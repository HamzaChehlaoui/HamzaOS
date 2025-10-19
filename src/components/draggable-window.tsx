"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useDesktopStore } from "@/lib/store"
import { playSound } from "@/lib/sound"
import { useMediaQuery } from "@/hooks/use-media-query"
import { X, Minus, Square } from "lucide-react"

interface DraggableWindowProps {
  id: string
  title: string
  icon: string
  key?: React.Key
  children: React.ReactNode
  onClose: () => void
}

export function DraggableWindow({ id, title, icon, children, onClose }: DraggableWindowProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const windowRef = useRef<HTMLDivElement>(null)
  const { windows, minimizeWindow, maximizeWindow, updateWindowPosition, bringToFront, soundEnabled } =
    useDesktopStore()
  const isMobile = useMediaQuery("(max-width: 768px)")

  const window = windows.find((w) => w.id === id)
  if (!window) return null

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("[data-no-drag]")) return
    if (isMobile) return

    setIsDragging(true)
    bringToFront(id)
    playSound("click", soundEnabled)

    if (windowRef.current) {
      const rect = windowRef.current.getBoundingClientRect()
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return

    const newX = e.clientX - dragOffset.x
    const newY = e.clientY - dragOffset.y

    updateWindowPosition(id, { x: newX, y: newY })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  if (isDragging) {
    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)
  }

  const handleClose = () => {
    playSound("close", soundEnabled)
    onClose()
  }

  const handleMinimize = () => {
    playSound("click", soundEnabled)
    minimizeWindow(id)
  }

  const handleMaximize = () => {
    playSound("click", soundEnabled)
    maximizeWindow(id)
  }

  return (
    <div
      ref={windowRef}
      className={`fixed bg-card border border-border rounded-lg shadow-2xl transition-all animate-in fade-in zoom-in-95 duration-200 ${
        window.isMaximized || isMobile ? "inset-0 m-0" : ""
      }`}
      style={{
        left: window.isMaximized || isMobile ? 0 : `${window.position.x}px`,
        top: window.isMaximized || isMobile ? 0 : `${window.position.y}px`,
        width: window.isMaximized || isMobile ? "100%" : `${window.size.width}px`,
        height: window.isMaximized || isMobile ? "100%" : `${window.size.height}px`,
        zIndex: window.zIndex,
        display: window.isMinimized ? "none" : "flex",
        flexDirection: "column",
      }}
    >
      {/* Title Bar */}
      <div
        onMouseDown={handleMouseDown}
        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 flex items-center justify-between cursor-move select-none rounded-t-md hover:from-blue-500 hover:to-purple-500 transition"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-lg flex-shrink-0">{icon}</span>
          <span className="font-semibold text-sm truncate">{title}</span>
        </div>
        <div className="flex gap-2 flex-shrink-0" data-no-drag>
          {!isMobile && (
            <>
              <button
                onClick={handleMinimize}
                className="hover:bg-white/20 p-1 rounded transition hover:scale-110 hidden sm:block"
                title="Minimize"
              >
                <Minus size={16} />
              </button>
              <button
                onClick={handleMaximize}
                className="hover:bg-white/20 p-1 rounded transition hover:scale-110 hidden sm:block"
                title="Maximize"
              >
                <Square size={16} />
              </button>
            </>
          )}
          <button
            onClick={handleClose}
            className="hover:bg-red-500 p-1 rounded transition hover:scale-110"
            title="Close"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 text-card-foreground">{children}</div>
    </div>
  )
}
