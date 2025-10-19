export function ProjectsWindow() {
  const projects = [
    {
      name: "TeleExpertise Platform",
      description: "Real-time video consultation platform with scheduling and payment integration",
      tech: ["Next.js", "WebRTC", "Stripe"],
    },
    {
      name: "Analytics Dashboard",
      description: "Real-time data visualization and reporting system",
      tech: ["React", "D3.js", "PostgreSQL"],
    },
    {
      name: "E-Commerce Store",
      description: "Full-stack e-commerce platform with inventory management",
      tech: ["Next.js", "MongoDB", "Tailwind CSS"],
    },
  ]

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-green-400">Portfolio Projects</h2>
      <div className="space-y-3">
        {projects.map((project) => (
          <div key={project.name} className="bg-slate-700/50 p-3 rounded border border-green-500/30">
            <h3 className="font-semibold text-green-300">{project.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">{project.description}</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {project.tech.map((t) => (
                <span key={t} className="text-xs bg-slate-600 px-2 py-1 rounded">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
