import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Window {
  id: string
  title: string
  icon: string
  content: string
  isMinimized: boolean
  isMaximized: boolean
  position: { x: number; y: number }
  size: { width: number; height: number }
  zIndex: number
}

interface DesktopStore {
  windows: Window[]
  maxZIndex: number
  openWindow: (window: Omit<Window, "isMinimized" | "isMaximized" | "zIndex">) => void
  closeWindow: (id: string) => void
  minimizeWindow: (id: string) => void
  maximizeWindow: (id: string) => void
  updateWindowPosition: (id: string, position: { x: number; y: number }) => void
  bringToFront: (id: string) => void
  theme: "light" | "dark" | "neon" | "matrix"
  setTheme: (theme: "light" | "dark" | "neon" | "matrix") => void
  soundEnabled: boolean
  setSoundEnabled: (enabled: boolean) => void
  language: "en" | "fr" | "ar"
  setLanguage: (language: "en" | "fr" | "ar") => void
}

export const useDesktopStore = create<DesktopStore>()(
  persist(
    (set) => ({
      windows: [],
      maxZIndex: 1,
      theme: "dark",
      soundEnabled: true,
      language: "en",

      openWindow: (window) =>
        set((state) => {
          const existingWindow = state.windows.find((w) => w.id === window.id)
          if (existingWindow) {
            return { windows: state.windows.map((w) => (w.id === window.id ? { ...w, isMinimized: false } : w)) }
          }
          return {
            windows: [
              ...state.windows,
              {
                ...window,
                isMinimized: false,
                isMaximized: false,
                zIndex: state.maxZIndex + 1,
              },
            ],
            maxZIndex: state.maxZIndex + 1,
          }
        }),

      closeWindow: (id) =>
        set((state) => ({
          windows: state.windows.filter((w) => w.id !== id),
        })),

      minimizeWindow: (id) =>
        set((state) => ({
          windows: state.windows.map((w) => (w.id === id ? { ...w, isMinimized: !w.isMinimized } : w)),
        })),

      maximizeWindow: (id) =>
        set((state) => ({
          windows: state.windows.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w)),
        })),

      updateWindowPosition: (id, position) =>
        set((state) => ({
          windows: state.windows.map((w) => (w.id === id ? { ...w, position } : w)),
        })),

      bringToFront: (id) =>
        set((state) => ({
          windows: state.windows.map((w) => (w.id === id ? { ...w, zIndex: state.maxZIndex + 1 } : w)),
          maxZIndex: state.maxZIndex + 1,
        })),

      setTheme: (theme) => set({ theme }),
      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
      setLanguage: (language) => set({ language }),
    }),
    {
      name: "hamza-os-store",
    },
  ),
)
