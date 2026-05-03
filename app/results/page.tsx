'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { LOVE_LANGUAGE_META, MBTI_META, ENNEAGRAM_META, FEEDBACK_META } from '@/lib/quiz-data'
import type { QuizResults } from '@/lib/scoring'

export default function ResultsPage() {
  const router = useRouter()
  const [results, setResults] = useState<QuizResults | null>(null)

  useEffect(() => {
    const stored = sessionStorage.getItem('quiz_results')
    if (!stored) {
      router.replace('/')
      return
    }
    const parsed: QuizResults = JSON.parse(stored)
    setResults(parsed)

    import('canvas-confetti').then(({ default: confetti }) => {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#3b82f6', '#22c55e', '#f59e0b', '#ef4444'],
      })
      setTimeout(() => {
        confetti({
          particleCount: 80,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors: ['#a855f7', '#3b82f6', '#22c55e'],
        })
        confetti({
          particleCount: 80,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors: ['#f59e0b', '#ef4444', '#a855f7'],
        })
      }, 400)
    })
  }, [router])

  if (!results) {
    return (
      <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-gray-400 font-medium">Loading...</div>
      </main>
    )
  }

  const ll = LOVE_LANGUAGE_META[results.loveLanguage]
  const mbti = MBTI_META[results.mbtiType]
  const enn = ENNEAGRAM_META[results.enneagramType]
  const fb = FEEDBACK_META[results.feedbackStyle]

  const llPepe = `/pepes/result-${results.loveLanguage.toLowerCase()}-i.png`

  return (
    <main className="min-h-screen bg-[#0a0a0a] py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-10 animate-fade-in">
        {/* Header */}
        <div className="text-center space-y-3">
          <p className="text-purple-400 font-bold text-sm uppercase tracking-widest">
            The results are in
          </p>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">
            YOUR RESULTS ARE IN
          </h1>
        </div>

        {/* Result cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 justify-items-center">
          {/* Love Language */}
          {ll && (
            <div
              className="bg-[#111] rounded-2xl p-6 space-y-4 border-2 flex flex-col"
              style={{ borderColor: ll.color, maxWidth: 260 }}
            >
              <div className="flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={llPepe} alt="" width={180} height={180} className="rounded-xl" />
              </div>
              <div className="space-y-1">
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: ll.color }}
                >
                  Work Love Language
                </p>
                <h2 className="text-xl font-black text-white">{ll.name}</h2>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed flex-1">{ll.description}</p>
              <div className="bg-[#1a1a1a] rounded-xl p-4 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  How to work with me
                </p>
                <p className="text-sm text-gray-300">{ll.worksWith}</p>
              </div>
            </div>
          )}

          {/* MBTI */}
          {mbti && (
            <div
              className="bg-[#111] rounded-2xl p-6 space-y-4 border-2 flex flex-col"
              style={{ borderColor: mbti.color, maxWidth: 260 }}
            >
              <div className="flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mbti.pepeFile} alt="" width={180} height={180} className="rounded-xl" />
              </div>
              <div className="space-y-1">
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: mbti.color }}
                >
                  MBTI
                </p>
                <h2 className="text-xl font-black text-white">
                  {results.mbtiType} - {mbti.name}
                </h2>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed flex-1">{mbti.description}</p>
            </div>
          )}

          {/* Enneagram */}
          {enn && (
            <div
              className="bg-[#111] rounded-2xl p-6 space-y-4 border-2 flex flex-col"
              style={{ borderColor: enn.color, maxWidth: 260 }}
            >
              <div className="flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={enn.pepeFile} alt="" width={180} height={180} className="rounded-xl" />
              </div>
              <div className="space-y-1">
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: enn.color }}
                >
                  Enneagram
                </p>
                <h2 className="text-xl font-black text-white">
                  Type {results.enneagramType} - {enn.name}
                </h2>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed flex-1">{enn.description}</p>
            </div>
          )}

          {/* Feedback Style */}
          {fb && (
            <div
              className="bg-[#111] rounded-2xl p-6 space-y-4 border-2 flex flex-col"
              style={{ borderColor: fb.color, maxWidth: 260 }}
            >
              <div className="flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fb.pepeFile} alt="" width={180} height={180} className="rounded-xl" />
              </div>
              <div className="space-y-1">
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: fb.color }}
                >
                  Feedback Style
                </p>
                <h2 className="text-xl font-black text-white">{fb.name}</h2>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed flex-1">{fb.description}</p>
              <div className="bg-[#1a1a1a] rounded-xl p-4 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  How to give me feedback
                </p>
                <p className="text-sm text-gray-300">{fb.worksWith}</p>
              </div>
            </div>
          )}
        </div>

        {/* Share section */}
        <div className="bg-[#111] border border-[#2a2a2a] rounded-2xl p-6 text-center space-y-3">
          <p className="text-xl font-black text-white">Share with the team!</p>
          <p className="text-gray-400 text-sm">
            Screenshot your result and post it in the team channel.
          </p>
        </div>

        {/* Take it again */}
        <div className="text-center pb-4">
          <button
            onClick={() => {
              sessionStorage.clear()
              router.push('/')
            }}
            className="text-gray-500 hover:text-gray-300 text-sm underline underline-offset-4 transition-colors"
          >
            Take it again (you won&apos;t get a different answer but no judgment)
          </button>
        </div>
      </div>
    </main>
  )
}
