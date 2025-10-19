"use client"

import { useDesktopStore } from "@/lib/store"

export function SettingsWindow() {
  const { theme, setTheme, soundEnabled, setSoundEnabled, language, setLanguage } = useDesktopStore()

  const themes = [
    { id: "light", label: "Light", icon: "☀️" },
    { id: "dark", label: "Dark", icon: "🌙" },
    { id: "neon", label: "Neon", icon: "⚡" },
    { id: "matrix", label: "Matrix", icon: "🟢" },
  ]

  const languages = [
    { id: "en", label: "English" },
    { id: "fr", label: "Français" },
    { id: "ar", label: "العربية" },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-blue-400">Settings</h2>

      {/* Theme Selection */}
      <div>
        <h3 className="font-semibold text-blue-300 mb-3">Theme</h3>
        <div className="grid grid-cols-2 gap-2">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id as "light" | "dark" | "neon" | "matrix")}
              className={`p-3 rounded border-2 transition ${
                theme === t.id
                  ? "border-blue-500 bg-blue-500/20"
                  : "border-slate-600 hover:border-slate-500 bg-slate-700/50"
              }`}
            >
              <div className="text-2xl mb-1">{t.icon}</div>
              <div className="text-xs font-medium">{t.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Sound Settings */}
      <div>
        <h3 className="font-semibold text-blue-300 mb-3">Sound</h3>
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`w-full p-3 rounded border-2 transition flex items-center justify-between ${
            soundEnabled ? "border-green-500 bg-green-500/20" : "border-slate-600 bg-slate-700/50"
          }`}
        >
          <span className="text-sm font-medium">{soundEnabled ? "Sound Enabled" : "Sound Disabled"}</span>
          <span className="text-xl">{soundEnabled ? "🔊" : "🔇"}</span>
        </button>
      </div>

      {/* Language Selection */}
      <div>
        <h3 className="font-semibold text-blue-300 mb-3">Language</h3>
        <div className="space-y-2">
          {languages.map((lang) => (
            <button
              key={lang.id}
              onClick={() => setLanguage(lang.id as "en" | "fr" | "ar")}
              className={`w-full p-3 rounded border-2 transition text-left ${
                language === lang.id
                  ? "border-purple-500 bg-purple-500/20"
                  : "border-slate-600 hover:border-slate-500 bg-slate-700/50"
              }`}
            >
              <div className="text-sm font-medium">{lang.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* About Settings */}
      <div className="bg-slate-700/50 p-3 rounded border border-slate-600 text-xs space-y-1">
        <p className="text-slate-400">HamzaOS v1.0</p>
        <p className="text-slate-400">Settings are automatically saved</p>
      </div>
    </div>
  )
}
