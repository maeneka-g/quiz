'use client'

import { useEffect, useState, useCallback } from 'react'
import { supabase, QuizResponse } from '@/lib/supabase'
import { LOVE_LANGUAGE_META, MBTI_META, ENNEAGRAM_META, FEEDBACK_META } from '@/lib/quiz-data'

export default function HostPage() {
  const [responses, setResponses] = useState<QuizResponse[]>([])
  const [isExporting, setIsExporting] = useState(false)
  const [exportStatus, setExportStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [isClearing, setIsClearing] = useState(false)
  const [newIds, setNewIds] = useState<Set<string>>(new Set())

  const fetchResponses = useCallback(async () => {
    const { data, error } = await supabase
      .from('quiz_responses')
      .select('*')
      .order('created_at', { ascending: true })

    if (!error && data) {
      setResponses(data as QuizResponse[])
    }
  }, [])

  useEffect(() => {
    fetchResponses()

    const channel = supabase
      .channel('quiz_responses_changes')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'quiz_responses' },
        (payload) => {
          const newRow = payload.new as QuizResponse
          setResponses((prev) => [...prev, newRow])
          setNewIds((prev) => new Set(prev).add(newRow.id))
          setTimeout(() => {
            setNewIds((prev) => {
              const next = new Set(prev)
              next.delete(newRow.id)
              return next
            })
          }, 2000)
        }
      )
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'quiz_responses' },
        () => {
          fetchResponses()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [fetchResponses])

  function handleExport() {
    setIsExporting(true)
    setExportStatus('idle')
    try {
      const headers = ['Name', 'Love Language', 'MBTI', 'Enneagram Type', 'Feedback Style', 'How to Work With Me', 'Love Language Description', 'MBTI Description', 'Enneagram Description', 'Feedback Description']
      const rows = responses.map((r) => {
        const ll = LOVE_LANGUAGE_META[r.love_language]
        const mbti = MBTI_META[r.mbti_type]
        const enn = ENNEAGRAM_META[r.enneagram_type]
        const fb = FEEDBACK_META[r.feedback_style]
        const howToWorkWithMe = [
          ll?.worksWith || '',
          mbti?.worksWith || '',
          enn?.worksWith || '',
          fb?.worksWith || '',
        ].filter(Boolean).join('\n\n')
        return [
          r.name,
          ll?.name || r.love_language,
          mbti ? `${r.mbti_type} - ${mbti.name}` : r.mbti_type,
          enn ? `Type ${r.enneagram_type} - ${enn.name}` : r.enneagram_type,
          fb?.name || r.feedback_style,
          howToWorkWithMe,
          ll?.description || '',
          mbti?.description || '',
          enn?.description || '',
          fb?.description || '',
        ].map((v) => `"${String(v).replace(/"/g, '""')}"`)
      })
      const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
      const blob = new Blob([csv], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'team-quiz-results.csv'
      a.click()
      URL.revokeObjectURL(url)
      setExportStatus('success')
    } catch {
      setExportStatus('error')
    } finally {
      setIsExporting(false)
    }
  }

  async function handleClear() {
    if (!confirm('Delete ALL quiz results? This cannot be undone.')) return
    setIsClearing(true)
    await supabase.from('quiz_responses').delete().neq('id', '00000000-0000-0000-0000-000000000000')
    setResponses([])
    setIsClearing(false)
  }

  const llCounts: Record<string, number> = {}
  const mbtiCounts: Record<string, number> = {}
  const ennCounts: Record<string, number> = {}
  const fbCounts: Record<string, number> = {}
  for (const r of responses) {
    llCounts[r.love_language] = (llCounts[r.love_language] || 0) + 1
    if (r.mbti_type) mbtiCounts[r.mbti_type] = (mbtiCounts[r.mbti_type] || 0) + 1
    if (r.enneagram_type) ennCounts[r.enneagram_type] = (ennCounts[r.enneagram_type] || 0) + 1
    if (r.feedback_style) fbCounts[r.feedback_style] = (fbCounts[r.feedback_style] || 0) + 1
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black text-white">HOST DASHBOARD</h1>
            <p className="text-gray-500 mt-1">Project this on the big screen</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleClear}
              disabled={isClearing || responses.length === 0}
              className="bg-[#1a1a1a] hover:bg-red-900/30 border border-[#333] hover:border-red-500 text-gray-400 hover:text-red-400 font-bold px-4 py-2.5 rounded-xl transition-all text-sm disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isClearing ? 'Clearing...' : 'Clear All Results'}
            </button>

            <button
              onClick={handleExport}
              disabled={isExporting || responses.length === 0}
              className="bg-purple-600 hover:bg-purple-500 disabled:bg-purple-900 text-white font-bold px-5 py-2.5 rounded-xl transition-all text-sm disabled:cursor-not-allowed shadow-lg shadow-purple-900/40"
            >
              {isExporting ? 'Downloading...' : 'Download CSV'}
            </button>
          </div>
        </div>

        {/* Export status */}
        {exportStatus === 'success' && (
          <div className="bg-green-900/20 border border-green-500 text-green-400 rounded-xl px-5 py-3 text-sm font-medium">
            CSV downloaded! Import it into Notion: open your database, click ••• menu, then Import then CSV.
          </div>
        )}
        {exportStatus === 'error' && (
          <div className="bg-red-900/20 border border-red-500 text-red-400 rounded-xl px-5 py-3 text-sm font-medium">
            Download failed. Try again.
          </div>
        )}

        {/* Stats bar */}
        <div className="bg-[#111] border border-[#2a2a2a] rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="text-3xl font-black text-white">{responses.length}</div>
            <div className="text-gray-500 text-sm">
              {responses.length === 1 ? 'response so far' : 'responses so far'}
            </div>
          </div>

          {responses.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Love languages */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
                  Work Love Languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(llCounts).map(([code, count]) => {
                    const meta = LOVE_LANGUAGE_META[code]
                    if (!meta) return null
                    return (
                      <span
                        key={code}
                        className="px-3 py-1 rounded-full text-sm font-bold text-white"
                        style={{ backgroundColor: `${meta.color}25`, border: `1px solid ${meta.color}` }}
                      >
                        {meta.name} ({count})
                      </span>
                    )
                  })}
                </div>
              </div>

              {/* MBTI */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
                  MBTI
                </p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(mbtiCounts).map(([code, count]) => {
                    const meta = MBTI_META[code]
                    return (
                      <span
                        key={code}
                        className="px-3 py-1 rounded-full text-sm font-bold text-white"
                        style={{
                          backgroundColor: `${meta?.color || '#666'}25`,
                          border: `1px solid ${meta?.color || '#666'}`,
                        }}
                      >
                        {code} ({count})
                      </span>
                    )
                  })}
                </div>
              </div>

              {/* Enneagram */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
                  Enneagram
                </p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(ennCounts).map(([code, count]) => {
                    const meta = ENNEAGRAM_META[code]
                    return (
                      <span
                        key={code}
                        className="px-3 py-1 rounded-full text-sm font-bold text-white"
                        style={{
                          backgroundColor: `${meta?.color || '#666'}25`,
                          border: `1px solid ${meta?.color || '#666'}`,
                        }}
                      >
                        {meta ? `${code} - ${meta.name}` : code} ({count})
                      </span>
                    )
                  })}
                </div>
              </div>

              {/* Feedback Style */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
                  Feedback Style
                </p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(fbCounts).map(([code, count]) => {
                    const meta = FEEDBACK_META[code]
                    return (
                      <span
                        key={code}
                        className="px-3 py-1 rounded-full text-sm font-bold text-white"
                        style={{
                          backgroundColor: `${meta?.color || '#666'}25`,
                          border: `1px solid ${meta?.color || '#666'}`,
                        }}
                      >
                        {meta ? meta.name : code} ({count})
                      </span>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Response grid */}
        {responses.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/pepes/waiting.png" alt="" width={140} height={140} className="mx-auto rounded-xl" />
            <p className="text-xl font-bold text-gray-400">
              Waiting for your team...
            </p>
            <p className="text-gray-600 text-sm">
              (they&apos;re probably still reading the instructions)
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {responses.map((r) => {
              const ll = LOVE_LANGUAGE_META[r.love_language]
              const mbti = MBTI_META[r.mbti_type]
              const enn = ENNEAGRAM_META[r.enneagram_type]
              const fb = FEEDBACK_META[r.feedback_style]
              const isNew = newIds.has(r.id)
              return (
                <div
                  key={r.id}
                  className={`bg-[#111] rounded-2xl p-5 space-y-3 border-2 transition-all duration-500 ${
                    isNew ? 'animate-card-in' : ''
                  }`}
                  style={{ borderColor: ll?.color || '#333' }}
                >
                  <div>
                    <h3 className="text-xl font-black text-white truncate">{r.name}</h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {ll && (
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: `${ll.color}25`, border: `1px solid ${ll.color}` }}
                      >
                        {ll.name}
                      </span>
                    )}
                    {mbti && (
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: `${mbti.color}25`, border: `1px solid ${mbti.color}` }}
                      >
                        {r.mbti_type}
                      </span>
                    )}
                    {enn && (
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: `${enn.color}25`, border: `1px solid ${enn.color}` }}
                      >
                        {r.enneagram_type} - {enn.name}
                      </span>
                    )}
                    {fb && (
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: `${fb.color}25`, border: `1px solid ${fb.color}` }}
                      >
                        {fb.name}
                      </span>
                    )}
                  </div>

                  {isNew && (
                    <div className="text-xs text-green-400 font-bold animate-pulse">
                      just submitted
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
