"use client"

import type React from "react"

import { useState } from "react"

export function ContactWindow() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Message sent:", { email, message })
    setEmail("")
    setMessage("")
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-pink-400">Get In Touch</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm focus:outline-none focus:border-pink-500"
            placeholder="your@email.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm focus:outline-none focus:border-pink-500 h-24 resize-none"
            placeholder="Your message here..."
          />
        </div>
        <button
          type="submit"
          className="w-full px-4 py-2 bg-gradient-to-r from-pink-600 to-rose-600 rounded font-medium text-sm hover:opacity-90 transition"
        >
          Send Message
        </button>
      </form>
      <div className="space-y-2 text-sm">
        <p className="text-muted-foreground">Or reach out directly:</p>
        <div className="space-y-1 font-mono text-xs">
          <p>
            <span className="text-blue-400">Email:</span> hamza@example.com
          </p>
          <p>
            <span className="text-blue-400">GitHub:</span> github.com/hamza
          </p>
          <p>
            <span className="text-blue-400">LinkedIn:</span> linkedin.com/in/hamza
          </p>
        </div>
      </div>
    </div>
  )
}
