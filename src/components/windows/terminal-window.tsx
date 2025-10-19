"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useDesktopStore } from "@/lib/store"

interface TerminalLine {
  type: "input" | "output" | "error"
  content: string
}

export function TerminalWindow() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "output", content: "HamzaOS Terminal v1.0" },
    { type: "output", content: "Type 'help' for available commands" },
  ])
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const terminalRef = useRef<HTMLDivElement>(null)
  const { openWindow, closeWindow, windows } = useDesktopStore()

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [lines])

  const commands: Record<string, () => void> = {
    help: () => {
      setLines((prev) => [
        ...prev,
        { type: "input", content: "$ help" },
        { type: "output", content: "Available commands:" },
        { type: "output", content: "  open <file>     - Open a file (about, skills, projects, contact, resume)" },
        { type: "output", content: "  close <file>    - Close an open window" },
        { type: "output", content: "  list            - List all open windows" },
        { type: "output", content: "  clear           - Clear terminal" },
        { type: "output", content: "  system info     - Show system information" },
        { type: "output", content: "  changelog       - Show changelog" },
        { type: "output", content: "  sudo access secret - Unlock secret content" },
        { type: "output", content: "  help            - Show this help message" },
      ])
    },
    clear: () => {
      setLines([])
    },
    "system info": () => {
      setLines((prev) => [
        ...prev,
        { type: "input", content: "$ system info" },
        { type: "output", content: "User: Hamza Chehlaoui" },
        { type: "output", content: "Role: Full-Stack Developer" },
        { type: "output", content: "Uptime: 6 years of coding" },
        { type: "output", content: "Current Project: TeleExpertise Platform" },
      ])
    },
    changelog: () => {
      openWindow({
        id: "changelog",
        title: "Changelog",
        icon: "📜",
        content: "Career milestones",
        position: { x: 150, y: 150 },
        size: { width: 600, height: 400 },
      })
      setLines((prev) => [
        ...prev,
        { type: "input", content: "$ changelog" },
        { type: "output", content: "Changelog opened" },
      ])
    },
    list: () => {
      const openWindows = windows.filter((w) => !w.isMinimized)
      setLines((prev) => [
        ...prev,
        { type: "input", content: "$ list" },
        { type: "output", content: "Open windows:" },
        ...openWindows.map((w) => ({ type: "output" as const, content: `  - ${w.title}` })),
      ])
    },
  }

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase()
    setLines((prev) => [...prev, { type: "input", content: `$ ${cmd}` }])

    if (trimmed === "") {
      return
    }

    if (trimmed.startsWith("open ")) {
      const file = trimmed.slice(5).trim()
      const fileMap: Record<string, { id: string; title: string; icon: string }> = {
        about: { id: "about", title: "About Me", icon: "📄" },
        skills: { id: "skills", title: "Technical Skills", icon: "⚙️" },
        projects: { id: "projects", title: "Portfolio Projects", icon: "📁" },
        contact: { id: "contact", title: "Contact", icon: "💌" },
        resume: { id: "resume", title: "Resume", icon: "📓" },
      }

      if (fileMap[file]) {
        const f = fileMap[file]
        openWindow({
          id: f.id,
          title: f.title,
          icon: f.icon,
          content: "",
          position: { x: 100 + Math.random() * 200, y: 100 + Math.random() * 200 },
          size: { width: 600, height: 400 },
        })
        setLines((prev) => [...prev, { type: "output", content: `Opening ${f.title}...` }])
      } else {
        setLines((prev) => [...prev, { type: "error", content: `Error: File '${file}' not found` }])
      }
    } else if (trimmed.startsWith("close ")) {
      const file = trimmed.slice(6).trim()
      const window = windows.find((w) => w.id === file)
      if (window) {
        closeWindow(file)
        setLines((prev) => [...prev, { type: "output", content: `Closed ${window.title}` }])
      } else {
        setLines((prev) => [...prev, { type: "error", content: `Error: Window '${file}' not found` }])
      }
    } else if (trimmed === "sudo access secret") {
      setLines((prev) => [
        ...prev,
        { type: "output", content: "Access granted! 🔓" },
        { type: "output", content: "Secret message: Keep building, keep learning. The best is yet to come!" },
      ])
    } else if (commands[trimmed]) {
      commands[trimmed]()
    } else {
      setLines((prev) => [...prev, { type: "error", content: `Command not found: ${cmd}` }])
    }

    setHistory([...history, cmd])
    setHistoryIndex(-1)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCommand(input)
      setInput("")
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      const newIndex = historyIndex + 1
      if (newIndex < history.length) {
        setHistoryIndex(newIndex)
        setInput(history[history.length - 1 - newIndex])
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setInput(history[history.length - 1 - newIndex])
      } else if (historyIndex === 0) {
        setHistoryIndex(-1)
        setInput("")
      }
    }
  }

  return (
    <div className="flex flex-col h-full bg-black">
      <div ref={terminalRef} className="flex-1 overflow-auto p-4 font-mono text-sm space-y-1">
        {lines.map((line, i) => (
          <div
            key={i}
            className={line.type === "input" ? "text-green-400" : line.type === "error" ? "text-red-400" : "text-white"}
          >
            {line.content}
          </div>
        ))}
      </div>
      <div className="border-t border-slate-700 p-4 flex items-center gap-2">
        <span className="text-green-400">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-white outline-none font-mono text-sm"
          placeholder="Type a command..."
          autoFocus
        />
      </div>
    </div>
  )
}
