"use client"

import { useEffect, useState } from "react"

interface GitHubRepo {
  name: string
  stars: number
  url: string
}

export function GitHubWidget() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchGitHub = async () => {
      try {
        // Replace 'hamza' with actual GitHub username
        const response = await fetch("https://api.github.com/users/hamza/repos?sort=stars&per_page=5")
        const data = await response.json()
        setRepos(
          data.map((repo: any) => ({
            name: repo.name,
            stars: repo.stargazers_count,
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
    <div className="bg-slate-700/50 p-3 rounded border border-slate-600 text-xs space-y-2">
      <h3 className="font-semibold text-blue-300">GitHub Repos</h3>
      {loading ? (
        <p className="text-muted-foreground">Loading...</p>
      ) : repos.length > 0 ? (
        <div className="space-y-1">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-blue-400 transition truncate"
            >
              <span className="text-yellow-400">★</span> {repo.name} ({repo.stars})
            </a>
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground">No repos found</p>
      )}
    </div>
  )
}
