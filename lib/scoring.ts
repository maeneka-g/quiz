import { QUESTIONS, MbtiAxis } from './quiz-data'

export type LoveLanguageCode = 'AFF' | 'QT' | 'AOS' | 'REC' | 'AUT'
export type FeedbackCode = 'DIRECT' | 'COMPASSIONATE' | 'FORWARD' | 'REFLECTIVE'

export interface QuizResults {
  loveLanguage: LoveLanguageCode
  mbtiType: string
  enneagramType: string
  feedbackStyle: FeedbackCode
}

const LL_CODES: LoveLanguageCode[] = ['AFF', 'QT', 'AOS', 'REC', 'AUT']
const FEEDBACK_CODES: FeedbackCode[] = ['DIRECT', 'COMPASSIONATE', 'FORWARD', 'REFLECTIVE']
const ENNEAGRAM_CODES = ['1', '2', '3', '4', '5', '6', '7', '8', '9']
const MBTI_AXES: { axis: MbtiAxis; letters: [string, string] }[] = [
  { axis: 'EI', letters: ['E', 'I'] },
  { axis: 'SN', letters: ['S', 'N'] },
  { axis: 'TF', letters: ['T', 'F'] },
  { axis: 'JP', letters: ['J', 'P'] },
]

function pickWinner<T extends string>(
  counts: Record<string, number>,
  codes: T[],
  firstAppearance: Record<string, number>
): T {
  let best: T = codes[0]
  let bestCount = -1
  let bestFirst = Infinity
  for (const code of codes) {
    const count = counts[code] || 0
    const first = firstAppearance[code] ?? Infinity
    if (count > bestCount || (count === bestCount && first < bestFirst)) {
      best = code
      bestCount = count
      bestFirst = first
    }
  }
  return best
}

export function calculateResults(answers: Record<number, string>): QuizResults {
  const loveCounts: Record<string, number> = { AFF: 0, QT: 0, AOS: 0, REC: 0, AUT: 0 }
  const feedbackCounts: Record<string, number> = { DIRECT: 0, COMPASSIONATE: 0, FORWARD: 0, REFLECTIVE: 0 }
  const mbtiCounts: Record<MbtiAxis, Record<string, number>> = {
    EI: { E: 0, I: 0 },
    SN: { S: 0, N: 0 },
    TF: { T: 0, F: 0 },
    JP: { J: 0, P: 0 },
  }
  const enneagramCounts: Record<string, number> = {
    '1': 0, '2': 0, '3': 0, '4': 0, '5': 0, '6': 0, '7': 0, '8': 0, '9': 0,
  }
  const firstAppearance: Record<string, number> = {}

  const qById = new Map(QUESTIONS.map((q) => [q.id, q]))
  const sortedIds = Object.keys(answers)
    .map(Number)
    .sort((a, b) => a - b)

  let order = 0
  for (const qId of sortedIds) {
    const q = qById.get(qId)
    const ans = answers[qId]
    if (!q || !ans) continue
    if (!(ans in firstAppearance)) firstAppearance[ans] = order++
    if (q.type === 'love_language' && ans in loveCounts) {
      loveCounts[ans]++
    } else if (q.type === 'feedback' && ans in feedbackCounts) {
      feedbackCounts[ans]++
    } else if (q.type === 'mbti' && q.axis) {
      if (ans in mbtiCounts[q.axis]) {
        mbtiCounts[q.axis][ans]++
      }
    } else if (q.type === 'enneagram' && ans in enneagramCounts) {
      enneagramCounts[ans]++
    }
  }

  const loveLanguage = pickWinner(loveCounts, LL_CODES, firstAppearance)
  const feedbackStyle = pickWinner(feedbackCounts, FEEDBACK_CODES, firstAppearance)

  const mbtiType = MBTI_AXES.map(({ axis, letters }) =>
    pickWinner(mbtiCounts[axis], letters, firstAppearance)
  ).join('')

  const enneagramType = pickWinner(enneagramCounts, ENNEAGRAM_CODES, firstAppearance)

  return {
    loveLanguage,
    mbtiType,
    enneagramType,
    feedbackStyle,
  }
}
