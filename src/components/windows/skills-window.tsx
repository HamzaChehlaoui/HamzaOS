export function SkillsWindow() {
  const skills = {
    Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    Backend: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs"],
    Tools: ["Git", "Docker", "Vercel", "AWS", "VS Code"],
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-purple-400">Technical Skills</h2>
      <div className="space-y-4">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <h3 className="font-semibold text-blue-300 mb-2">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-xs font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
