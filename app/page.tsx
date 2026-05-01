'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'

export default function LandingPage() {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setError('We need your name, bestie.')
      return
    }
    sessionStorage.setItem('quiz_name', trimmed)
    router.push('/quiz')
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-lg text-center space-y-6 animate-fade-in">
        {/* Landing pepe */}
        <div className="flex justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pepes/landing.png"
            alt=""
            width={120}
            height={120}
            className="rounded-xl"
          />
        </div>

        {/* Title */}
        <h1 className="text-5xl font-black text-white leading-none tracking-tight">
          Work Personality Quiz
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-gray-300 font-medium">
          Find out your work love language + personality type.{' '}
          <span className="text-purple-400">Chaos ensues.</span>
        </p>

        {/* Meme disclaimer */}
        <p className="text-sm text-gray-500 italic">
          (this is scientific. we promise. we did not make this up in a week.)
        </p>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50" />

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); setError('') }}
              placeholder="Your name (yes, your real one)"
              className="w-full bg-[#1a1a1a] border border-[#333] text-white placeholder-gray-500 rounded-xl px-5 py-4 text-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
              autoFocus
            />
            {error && (
              <p className="text-red-400 text-sm mt-2 text-left">{error}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold text-xl py-4 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-900/40"
          >
            Let&apos;s go →
          </button>
        </form>

        {/* Stats pills */}
        <div className="flex justify-center gap-3 flex-wrap pt-2">
          {['43 questions', '~7 minutes', '3 results', '0 wrong answers'].map((stat) => (
            <span
              key={stat}
              className="bg-[#1a1a1a] border border-[#2a2a2a] text-gray-400 text-xs px-3 py-1.5 rounded-full"
            >
              {stat}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 text-center text-gray-600 text-sm">
        made by mg 💖
      </footer>
    </main>
  )
}
