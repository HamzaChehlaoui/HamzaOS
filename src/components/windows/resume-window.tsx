export function ResumeWindow() {
  return (
    <div className="space-y-4 text-sm">
      <h2 className="text-2xl font-bold text-orange-400">Resume / CV</h2>

      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-orange-300">Experience</h3>
          <div className="mt-2 space-y-2 text-xs">
            <div>
              <p className="font-semibold">Senior Full-Stack Developer</p>
              <p className="text-muted-foreground">TeleExpertise Inc. | 2022 - Present</p>
            </div>
            <div>
              <p className="font-semibold">Full-Stack Developer</p>
              <p className="text-muted-foreground">StartupXYZ | 2020 - 2022</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-orange-300">Education</h3>
          <div className="mt-2 space-y-2 text-xs">
            <div>
              <p className="font-semibold">Bachelor of Science in Computer Science</p>
              <p className="text-muted-foreground">University Name | 2018</p>
            </div>
          </div>
        </div>

        <button className="w-full px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded font-medium text-sm transition">
          Download PDF
        </button>
      </div>
    </div>
  )
}
