'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { QUESTIONS } from '@/lib/quiz-data'
import { calculateResults } from '@/lib/scoring'

export default function QuizPage() {
  const router = useRouter()
  const [name, setName] = useState<string | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [selected, setSelected] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [visible, setVisible] = useState(true)
  const [shuffledOptions, setShuffledOptions] = useState(() => {
    const opts = [...QUESTIONS[0].options]
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]]
    }
    return opts
  })

  useEffect(() => {
    const storedName = sessionStorage.getItem('quiz_name')
    if (!storedName) {
      router.replace('/')
      return
    }
    setName(storedName)
  }, [router])

  const submitResults = useCallback(async (finalAnswers: Record<number, string>) => {
    setIsSubmitting(true)
    const results = calculateResults(finalAnswers)

    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          love_language: results.loveLanguage,
          mbti_type: results.mbtiType,
          enneagram_type: results.enneagramType,
          feedback_style: results.feedbackStyle,
          answers: finalAnswers,
        }),
      })
    } catch (err) {
      console.error('Failed to submit:', err)
    }

    sessionStorage.setItem('quiz_results', JSON.stringify(results))
    router.push('/results')
  }, [name, router])

  function handleSelect(value: string) {
    if (selected) return
    setSelected(value)

    const question = QUESTIONS[currentQuestion]
    const newAnswers = { ...answers, [question.id]: value }
    setAnswers(newAnswers)

    setTimeout(() => {
      if (currentQuestion < QUESTIONS.length - 1) {
        setVisible(false)
        setTimeout(() => {
          const nextIdx = currentQuestion + 1
          const opts = [...QUESTIONS[nextIdx].options]
          for (let i = opts.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [opts[i], opts[j]] = [opts[j], opts[i]]
          }
          setShuffledOptions(opts)
          setCurrentQuestion(nextIdx)
          setSelected(null)
          setVisible(true)
        }, 200)
      } else {
        submitResults(newAnswers)
      }
    }, 300)
  }

  if (!name || isSubmitting) {
    return (
      <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-5xl animate-bounce">🧠</div>
          <p className="text-xl text-gray-400 font-medium">
            {isSubmitting ? 'Calculating your vibe...' : 'Loading...'}
          </p>
        </div>
      </main>
    )
  }

  const question = QUESTIONS[currentQuestion]
  const progress = ((currentQuestion) / QUESTIONS.length) * 100

  const optionColors = [
    'border-purple-500 hover:bg-purple-500/10',
    'border-blue-500 hover:bg-blue-500/10',
    'border-green-500 hover:bg-green-500/10',
    'border-yellow-500 hover:bg-yellow-500/10',
    'border-red-500 hover:bg-red-500/10',
  ]

  return (
    <main className="min-h-screen bg-[#0a0a0a] flex flex-col">
      {/* Progress bar */}
      <div className="w-full bg-[#1a1a1a] h-2">
        <div
          className="h-2 bg-gradient-to-r from-purple-600 to-blue-500 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl space-y-6">
          {/* Question counter */}
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>Question {currentQuestion + 1} of {QUESTIONS.length}</span>
            <span className="text-gray-600">{name}</span>
          </div>

          {/* Question card */}
          <div
            className={`space-y-5 transition-all duration-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            {/* Pepe image */}
            <div className="flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={question.pepeFile}
                alt=""
                width={160}
                height={160}
                className="rounded-xl"
              />
            </div>

            {/* Meme caption */}
            <div className="text-center">
              <span className="inline-block bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full meme-caption text-base md:text-lg">
                {question.memeCaption}
              </span>
            </div>

            {/* Question text */}
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center leading-snug">
              {question.question}
            </h2>

            {/* Options */}
            <div className="space-y-3">
              {shuffledOptions.map((option, idx) => {
                const colorClass = optionColors[idx % optionColors.length]
                const isSelected = selected === option.value
                return (
                  <button
                    key={option.value}
                    onClick={() => handleSelect(option.value)}
                    disabled={!!selected}
                    className={`w-full text-left bg-[#111] border-l-4 ${colorClass} rounded-xl px-5 py-4 text-white font-medium transition-all duration-150 disabled:cursor-not-allowed ${
                      isSelected
                        ? 'opacity-100 scale-[1.01] brightness-125'
                        : selected
                        ? 'opacity-40'
                        : 'hover:scale-[1.01]'
                    }`}
                  >
                    <span className="text-base leading-snug">{option.text}</span>
                  </button>
                )
              })}
            </div>
          </div>

        </div>
      </div>
    </main>
  )
}
