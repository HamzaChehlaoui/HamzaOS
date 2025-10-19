"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { DraggableWindow } from "@/components/draggable-window"
import { DesktopIcon } from "@/components/desktop-icon"
import { Taskbar } from "@/components/taskbar"
import { MobileMenu } from "@/components/mobile-menu"
import { DesktopWidgets } from "@/components/desktop-widgets"
import { useDesktopStore } from "@/lib/store"
import { AboutWindow } from "@/components/windows/about-window"
import { SkillsWindow } from "@/components/windows/skills-window"
import { ProjectsWindow } from "@/components/windows/projects-window"
import { ContactWindow } from "@/components/windows/contact-window"
import { ResumeWindow } from "@/components/windows/resume-window"
import { SystemInfoWindow } from "@/components/windows/system-info-window"
import { ChangelogWindow } from "@/components/windows/changelog-window"
import { TerminalWindow } from "@/components/windows/terminal-window"
import { SettingsWindow } from "@/components/windows/settings-window"
import { GitHubWindow } from "@/components/windows/github-window"

export default function Home() {
  const { windows, closeWindow } = useDesktopStore()
  const [booted, setBooted] = useState(false)
  const [bootProgress, setBootProgress] = useState(0)

  useEffect(() => {
    // Smooth boot progress animation
    const progressInterval = setInterval(() => {
      setBootProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2
      })
    }, 30)

    const timer = setTimeout(() => setBooted(true), 2000)
    return () => {
      clearTimeout(timer)
      clearInterval(progressInterval)
    }
  }, [])

  if (!booted) {
    return (
      <div className="w-full h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black flex items-center justify-center flex-col gap-6 relative overflow-hidden">
        {/* Animated background particles */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-700" />
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative z-10 text-center px-4 space-y-6">
          {/* Logo/Brand */}
          <div className="mb-8">
            <div className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
              HamzaOS
            </div>
            <div className="text-sm text-gray-400 mt-2 tracking-widest">PORTFOLIO SYSTEM v2.0</div>
          </div>

          {/* Boot messages */}
          <div className="font-mono text-sm space-y-2">
            <div className="text-green-400 flex items-center justify-center gap-2">
              <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Initializing core modules...
            </div>
            <div className="text-blue-400 flex items-center justify-center gap-2">
              <span className="inline-block w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
              Loading portfolio data...
            </div>
            <div className="text-purple-400 flex items-center justify-center gap-2">
              <span className="inline-block w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
              Configuring interface...
            </div>
            {bootProgress >= 90 && (
              <div className="text-cyan-400 flex items-center justify-center gap-2">
                <span className="inline-block w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                System ready ✔
              </div>
            )}
          </div>

          {/* Progress bar */}
          <div className="w-80 mx-auto mt-8">
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden shadow-lg">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 transition-all duration-300 ease-out rounded-full"
                style={{ width: `${bootProgress}%` }}
              >
                <div className="h-full w-full bg-white/20 animate-pulse"></div>
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2 font-mono">{bootProgress}%</div>
          </div>
        </div>
      </div>
    )
  }

  const windowContent: Record<string, React.ReactNode> = {
    about: <AboutWindow />,
    skills: <SkillsWindow />,
    projects: <ProjectsWindow />,
    contact: <ContactWindow />,
    resume: <ResumeWindow />,
    "system-info": <SystemInfoWindow />,
    changelog: <ChangelogWindow />,
    terminal: <TerminalWindow />,
    settings: <SettingsWindow />,
    github: <GitHubWindow />,
  }

  return (
    <div className="w-full h-screen relative overflow-hidden">
      {/* Enhanced Background with Multiple Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-gray-900">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-blue-500/20 to-transparent rounded-full blur-3xl animate-pulse" 
               style={{ animationDuration: '8s' }} />
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-500/20 to-transparent rounded-full blur-3xl animate-pulse" 
               style={{ animationDuration: '10s', animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-gradient-to-r from-cyan-500/10 to-transparent rounded-full blur-3xl animate-pulse" 
               style={{ animationDuration: '12s', animationDelay: '4s' }} />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-20"
             style={{
               backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
               backgroundSize: '50px 50px'
             }}>
        </div>

        {/* Radial gradient overlays for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.15),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.15),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]" />

        {/* Noise texture for depth */}
        <div className="absolute inset-0 opacity-50 mix-blend-overlay"
             style={{
               backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`
             }}>
        </div>
      </div>

      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent animate-scan" />
      </div>

      {/* Mobile Menu */}
      <MobileMenu />

      {/* Desktop Icons with fade-in animation */}
      <div className="relative z-0 p-8 flex flex-wrap gap-8 content-start md:gap-8 animate-fade-in">
        <DesktopIcon
          id="about"
          label="AboutMe.txt"
          icon="📄"
          title="About Me"
          content="Personal information and background"
        />
        <DesktopIcon
          id="skills"
          label="Skills.exe"
          icon="⚙️"
          title="Technical Skills"
          content="Technical stack and expertise"
        />
        <DesktopIcon
          id="projects"
          label="Projects"
          icon="📁"
          title="Portfolio Projects"
          content="My recent projects and work"
        />
        <DesktopIcon id="contact" label="Contact.lnk" icon="💌" title="Contact" content="Get in touch with me" />
        <DesktopIcon id="resume" label="Resume.pdf" icon="📓" title="Resume" content="Download my CV" />
        <DesktopIcon id="terminal" label="Terminal.exe" icon="💻" title="Terminal" content="Command line interface" />
        <DesktopIcon id="settings" label="Settings.exe" icon="⚙️" title="Settings" content="System settings" />
        <DesktopIcon id="github" label="GitHub.lnk" icon="🐙" title="GitHub" content="My repositories" />
      </div>

      {/* Desktop Widgets */}
      <DesktopWidgets />

      {/* Open Windows */}
      {windows.map((window) => (
        <DraggableWindow
          key={window.id}
          id={window.id}
          title={window.title}
          icon={window.icon}
          onClose={() => closeWindow(window.id)}
        >
          {windowContent[window.id] || <div>{window.content}</div>}
        </DraggableWindow>
      ))}

      {/* Taskbar */}
      <Taskbar />

      <style jsx>{`
        @keyframes scan {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100vh);
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-scan {
          animation: scan 8s linear infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        
        .delay-700 {
          animation-delay: 0.7s;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  )
}