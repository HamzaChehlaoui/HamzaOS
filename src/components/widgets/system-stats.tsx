"use client"

import { useEffect, useState } from "react"

export function SystemStats() {
  const [stats, setStats] = useState({
    cpu: 0,
    memory: 0,
    uptime: 0,
  })

  useEffect(() => {
    const updateStats = () => {
      // Simulate system stats with random values
      setStats({
        cpu: Math.floor(Math.random() * 100),
        memory: Math.floor(Math.random() * 100),
        uptime: Math.floor(Math.random() * 1000),
      })
    }

    updateStats()
    const interval = setInterval(updateStats, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-slate-700/50 p-3 rounded border border-slate-600 text-xs space-y-2">
      <h3 className="font-semibold text-green-300">System Stats</h3>
      <div className="space-y-1 font-mono text-xs">
        <div className="flex justify-between">
          <span>CPU:</span>
          <span className="text-green-400">{stats.cpu}%</span>
        </div>
        <div className="flex justify-between">
          <span>Memory:</span>
          <span className="text-green-400">{stats.memory}%</span>
        </div>
        <div className="flex justify-between">
          <span>Uptime:</span>
          <span className="text-green-400">{stats.uptime}h</span>
        </div>
      </div>
    </div>
  )
}
