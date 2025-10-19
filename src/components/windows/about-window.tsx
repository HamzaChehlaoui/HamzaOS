export function AboutWindow() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-blue-400">About Me</h2>
      <div className="space-y-3 text-sm leading-relaxed">
        <p>
          Hi, I'm Hamza Chehlaoui, a full-stack developer passionate about building beautiful, functional web
          experiences.
        </p>
        <p>
          With 6+ years of coding experience, I've worked on everything from startups to enterprise platforms. I believe
          in writing clean code, thoughtful design, and creating products that matter.
        </p>
        <div className="bg-slate-700/50 p-3 rounded border border-blue-500/30 mt-4">
          <p className="font-mono text-xs">
            <span className="text-green-400">$</span> whoami
            <br />
            <span className="text-yellow-400">Full-Stack Developer | UI/UX Enthusiast | Open Source Contributor</span>
          </p>
        </div>
      </div>
    </div>
  )
}
