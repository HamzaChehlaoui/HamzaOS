"use client"

import { useState } from "react"
import { useDesktopStore } from "@/lib/store"
import { Menu, X } from "lucide-react"

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const { openWindow } = useDesktopStore()

  const menuItems = [
    { id: "about", label: "About Me", icon: "📄" },
    { id: "skills", label: "Skills", icon: "⚙️" },
    { id: "projects", label: "Projects", icon: "📁" },
    { id: "contact", label: "Contact", icon: "💌" },
    { id: "resume", label: "Resume", icon: "📓" },
    { id: "github", label: "GitHub", icon: "🐙" },
    { id: "terminal", label: "Terminal", icon: "💻" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ]

  const handleMenuClick = (id: string, label: string, icon: string) => {
    openWindow({
      id,
      title: label,
      icon,
      content: "",
      position: { x: 0, y: 0 },
      size: { width: window.innerWidth, height: window.innerHeight },
    })
    setIsOpen(false)
  }

  return (
    <div className="md:hidden fixed top-4 left-4 z-50">
      <button onClick={() => setIsOpen(!isOpen)} className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition">
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isOpen && (
        <div className="absolute top-12 left-0 bg-slate-800 border border-slate-700 rounded-lg shadow-lg w-48">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item.id, item.label, item.icon)}
              className="w-full text-left px-4 py-3 hover:bg-slate-700 transition border-b border-slate-700 last:border-b-0 flex items-center gap-2"
            >
              <span>{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
