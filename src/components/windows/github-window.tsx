"use client"

import { useEffect, useState } from "react"

interface GitHubRepo {
  name: string
  description: string
  stars: number
  language: string
  url: string
}

export function GitHubWindow() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchGitHub = async () => {
      try {
        // Replace 'hamza' with actual GitHub username
        const response = await fetch("https://api.github.com/users/hamza/repos?sort=stars&per_page=10")
        const data = await response.json()
        setRepos(
          data.map((repo: any) => ({
            name: repo.name,
            description: repo.description || "No description",
            stars: repo.stargazers_count,
            language: repo.language || "Unknown",
            url: repo.html_url,
          })),
        )
      } catch (error) {
        console.error("Failed to fetch GitHub repos:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchGitHub()
  }, [])

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-purple-400">GitHub Repositories</h2>

      {loading ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground">Loading repositories...</p>
        </div>
      ) : repos.length > 0 ? (
        <div className="space-y-3">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-slate-700/50 p-3 rounded border border-purple-500/30 hover:border-purple-500 hover:bg-slate-700/70 transition"
            >
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-semibold text-purple-300">{repo.name}</h3>
                <span className="text-yellow-400 text-sm">★ {repo.stars}</span>
              </div>
              <p className="text-xs text-muted-foreground mb-2">{repo.description}</p>
              <div className="text-xs text-blue-300">{repo.language}</div>
            </a>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No repositories found</p>
        </div>
      )}
    </div>
  )
}
