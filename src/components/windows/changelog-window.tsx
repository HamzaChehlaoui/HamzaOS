export function ChangelogWindow() {
  const changelog = [
    { version: "v1.0", date: "2025", description: "Still learning, still building..." },
    { version: "v0.9", date: "2024", description: "Joined startup project" },
    { version: "v0.5", date: "2022", description: "Built first web app" },
    { version: "v0.1", date: "2019", description: "Started coding in Java" },
  ]

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-indigo-400">Changelog</h2>
      <div className="space-y-3">
        {changelog.map((entry) => (
          <div key={entry.version} className="border-l-2 border-indigo-500 pl-3">
            <div className="flex justify-between items-start">
              <span className="font-semibold text-indigo-300">{entry.version}</span>
              <span className="text-xs text-muted-foreground">{entry.date}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">{entry.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
