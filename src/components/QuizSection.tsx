import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, RotateCcw, Shuffle, X } from 'lucide-react'
import type { QuizQuestion } from '../types'

interface QuizSectionProps {
  courseSlug: string
  questions: QuizQuestion[]
}

type FilterMode = 'all' | 'unanswered' | 'wrong' | 'correct'
const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const

export function QuizSection({ courseSlug, questions }: QuizSectionProps) {
  const storageKey = `btmyo-quiz-${courseSlug}`

  const [answers, setAnswers] = useState<Record<number, number>>(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      return raw ? (JSON.parse(raw) as Record<number, number>) : {}
    } catch {
      return {}
    }
  })

  const [filter, setFilter] = useState<FilterMode>('all')
  const [order, setOrder] = useState<number[]>(() => questions.map((q) => q.id))

  useEffect(() => {
    setOrder(questions.map((q) => q.id))
  }, [questions])

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(answers))
    } catch {
      // ignore storage errors
    }
  }, [storageKey, answers])

  const questionMap = useMemo(() => {
    const map = new Map<number, QuizQuestion>()
    for (const q of questions) map.set(q.id, q)
    return map
  }, [questions])

  const stats = useMemo(() => {
    let correct = 0
    let wrong = 0
    for (const q of questions) {
      const chosen = answers[q.id]
      if (chosen === undefined) continue
      if (chosen === q.correctIndex) correct += 1
      else wrong += 1
    }
    const answered = correct + wrong
    const unanswered = questions.length - answered
    return { total: questions.length, answered, correct, wrong, unanswered }
  }, [questions, answers])

  const orderedQuestions = useMemo(() => {
    return order
      .map((id) => questionMap.get(id))
      .filter((q): q is QuizQuestion => Boolean(q))
      .filter((q) => {
        const chosen = answers[q.id]
        if (filter === 'unanswered') return chosen === undefined
        if (filter === 'correct') return chosen !== undefined && chosen === q.correctIndex
        if (filter === 'wrong') return chosen !== undefined && chosen !== q.correctIndex
        return true
      })
  }, [order, questionMap, answers, filter])

  const handleSelect = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => {
      if (prev[questionId] !== undefined) return prev
      return { ...prev, [questionId]: optionIndex }
    })
  }

  const handleClearSingle = (questionId: number) => {
    setAnswers((prev) => {
      const next = { ...prev }
      delete next[questionId]
      return next
    })
  }

  const handleResetAll = () => {
    setAnswers({})
    setFilter('all')
    setOrder(questions.map((q) => q.id))
  }

  const handleShuffle = () => {
    setOrder((prev) => {
      const copy = [...prev]
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[copy[i], copy[j]] = [copy[j], copy[i]]
      }
      return copy
    })
  }

  const progressPercent =
    stats.total > 0 ? Math.round((stats.answered / stats.total) * 100) : 0

  return (
    <div className="space-y-6">
      {/* Sticky score & filter control bar */}
      <div
        className="sticky top-[58px] z-30 rounded-xl border p-4 backdrop-blur-md lg:top-[102px]"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-surface) 92%, transparent)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          {/* Score indicators */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <div>
              <span className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>
                Çözülen
              </span>
              <div className="font-mono-tech tabular-nums text-sm font-bold">
                {stats.answered} / {stats.total}
              </div>
            </div>
            <div className="h-7 w-px" style={{ backgroundColor: 'var(--border)' }} />
            <div>
              <span className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--success)' }}>
                Doğru
              </span>
              <div className="font-mono-tech tabular-nums text-sm font-bold" style={{ color: 'var(--success)' }}>
                {stats.correct}
              </div>
            </div>
            <div>
              <span className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--danger)' }}>
                Yanlış
              </span>
              <div className="font-mono-tech tabular-nums text-sm font-bold" style={{ color: 'var(--danger)' }}>
                {stats.wrong}
              </div>
            </div>
            <div>
              <span className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>
                Boş
              </span>
              <div className="font-mono-tech tabular-nums text-sm font-bold" style={{ color: 'var(--text-secondary)' }}>
                {stats.unanswered}
              </div>
            </div>
          </div>

          {/* Filter & Action buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: `Tümü (${stats.total})` },
                { id: 'unanswered', label: `Boş (${stats.unanswered})` },
                { id: 'correct', label: `Doğru (${stats.correct})` },
                { id: 'wrong', label: `Yanlış (${stats.wrong})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className="font-mono-tech rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'var(--bg-elevated)',
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    color: active ? 'var(--accent-ink)' : 'var(--text-secondary)',
                  }}
                >
                  {tab.label}
                </button>
              )
            })}

            <button
              type="button"
              onClick={handleShuffle}
              className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            >
              <Shuffle className="h-3 w-3" />
              Karıştır
            </button>

            <button
              type="button"
              onClick={handleResetAll}
              className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-secondary)',
              }}
            >
              <RotateCcw className="h-3 w-3" />
              Sıfırla
            </button>
          </div>
        </div>

        {/* Thin progress bar */}
        <div
          className="mt-3 h-1.5 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--bg-surface-alt)' }}
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: 'var(--accent)',
            }}
          />
        </div>
      </div>

      {/* Question Cards */}
      {orderedQuestions.length === 0 ? (
        <div
          className="rounded-xl border p-8 text-center text-sm"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border)',
            color: 'var(--text-muted)',
          }}
        >
          Seçili filtrede gösterilecek soru bulunmuyor.
        </div>
      ) : (
        <div className="space-y-4">
          {orderedQuestions.map((q) => {
            const selectedIndex = answers[q.id]
            const isAnswered = selectedIndex !== undefined
            const isCorrect = isAnswered && selectedIndex === q.correctIndex

            return (
              <motion.article
                key={q.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden rounded-xl border transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: !isAnswered
                    ? 'var(--border)'
                    : isCorrect
                      ? 'var(--success-border)'
                      : 'var(--danger-border)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                {/* Question Card Header */}
                <div
                  className="flex items-center justify-between gap-3 border-b px-5 py-3"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-tech tabular-nums text-xs font-bold tracking-wider uppercase">
                      Soru {String(q.id).padStart(2, '0')}
                    </span>
                    <span
                      className="font-mono-tech text-[11px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {q.points} puan
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {isAnswered && (
                      <>
                        <span
                          className="font-mono-tech inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold"
                          style={{
                            backgroundColor: isCorrect ? 'var(--success-bg)' : 'var(--danger-bg)',
                            color: isCorrect ? 'var(--success)' : 'var(--danger)',
                          }}
                        >
                          {isCorrect ? (
                            <>
                              <Check className="h-3 w-3" strokeWidth={2.5} />
                              Doğru
                            </>
                          ) : (
                            <>
                              <X className="h-3 w-3" strokeWidth={2.5} />
                              Yanlış
                            </>
                          )}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleClearSingle(q.id)}
                          className="font-mono-tech rounded border px-2 py-0.5 text-[10px] transition-colors"
                          style={{
                            borderColor: 'var(--border)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          Temizle
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Question Body */}
                <div className="p-5">
                  <p className="mb-5 whitespace-pre-line text-sm leading-relaxed font-medium sm:text-[15px]">
                    {q.question}
                  </p>

                  {/* Options */}
                  <div className="space-y-2">
                    {q.options.map((opt, idx) => {
                      const isThisSelected = selectedIndex === idx
                      const isThisCorrect = idx === q.correctIndex

                      let bg = 'var(--bg-elevated)'
                      let border = 'var(--border)'
                      let text = 'var(--text-primary)'
                      let badgeBg = 'var(--bg-surface)'
                      let badgeColor = 'var(--text-secondary)'

                      if (isAnswered) {
                        if (isThisCorrect) {
                          bg = 'var(--success-bg)'
                          border = 'var(--success-border)'
                          text = 'var(--text-primary)'
                          badgeBg = 'var(--success)'
                          badgeColor = '#ffffff'
                        } else if (isThisSelected && !isThisCorrect) {
                          bg = 'var(--danger-bg)'
                          border = 'var(--danger-border)'
                          text = 'var(--text-primary)'
                          badgeBg = 'var(--danger)'
                          badgeColor = '#ffffff'
                        } else {
                          bg = 'transparent'
                          border = 'var(--border)'
                          text = 'var(--text-muted)'
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelect(q.id, idx)}
                          className="group flex w-full items-center gap-3 rounded-lg border px-3.5 py-3 text-left text-sm transition-all"
                          style={{
                            backgroundColor: bg,
                            borderColor: border,
                            color: text,
                            cursor: isAnswered ? 'default' : 'pointer',
                          }}
                        >
                          <span
                            className="font-mono-tech flex h-6 w-6 shrink-0 items-center justify-center rounded border text-xs font-semibold transition-colors"
                            style={{
                              backgroundColor: badgeBg,
                              borderColor:
                                isAnswered && (isThisCorrect || isThisSelected)
                                  ? 'transparent'
                                  : 'var(--border-strong)',
                              color: badgeColor,
                            }}
                          >
                            {isAnswered && isThisCorrect ? (
                              <Check className="h-3.5 w-3.5" strokeWidth={3} />
                            ) : isAnswered && isThisSelected && !isThisCorrect ? (
                              <X className="h-3.5 w-3.5" strokeWidth={3} />
                            ) : (
                              OPTION_LETTERS[idx]
                            )}
                          </span>

                          <span className="flex-1 leading-snug">{opt}</span>

                          {isAnswered && isThisCorrect && (
                            <span
                              className="font-mono-tech shrink-0 text-[11px] font-semibold"
                              style={{ color: 'var(--success)' }}
                            >
                              Doğru Cevap
                            </span>
                          )}
                          {isAnswered && isThisSelected && !isThisCorrect && (
                            <span
                              className="font-mono-tech shrink-0 text-[11px] font-semibold"
                              style={{ color: 'var(--danger)' }}
                            >
                              Seçiminiz
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      )}
    </div>
  )
}
