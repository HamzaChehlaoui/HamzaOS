export function SystemInfoWindow() {
  const systemInfo = {
    User: "Hamza Chehlaoui",
    Role: "Full-Stack Developer",
    Uptime: "6 years of coding",
    "Current Project": "TeleExpertise Platform",
    "OS Version": "HamzaOS v1.0",
    "Last Updated": new Date().toLocaleDateString(),
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-cyan-400">System Information</h2>
      <div className="bg-slate-700/50 p-4 rounded border border-cyan-500/30 font-mono text-xs space-y-2">
        {Object.entries(systemInfo).map(([key, value]) => (
          <div key={key} className="flex justify-between">
            <span className="text-cyan-400">{key}:</span>
            <span className="text-white">{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
