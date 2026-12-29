import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, CalendarDays, Clock, List, MapPin, User } from 'lucide-react'
import { chronologicalExams } from '../data/courses'
import type { Course } from '../types'

interface CountdownParts {
  days: number
  hours: number
  minutes: number
  seconds: number
  completed: boolean
}

function getCountdown(targetIsoDateTime: string): CountdownParts {
  const target = new Date(targetIsoDateTime).getTime()
  const diff = target - Date.now()
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true }
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds, completed: false }
}

// January 2027 starts on Friday (index 4 in Mon-Sun 0..6 grid) and has 31 days.
const JAN_2027_START_OFFSET = 4
const JAN_2027_DAYS = 31
const WEEKDAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']

export function ExamCalendar() {
  const [viewMode, setViewMode] = useState<'calendar' | 'timeline'>('calendar')
  const [selectedDay, setSelectedDay] = useState<number>(5)
  const [nowTick, setNowTick] = useState<number>(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowTick(Date.now())
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const examsByDay = useMemo(() => {
    const map = new Map<number, Course[]>()
    for (const c of chronologicalExams) {
      const existing = map.get(c.exam.dayOfMonth) ?? []
      existing.push(c)
      map.set(c.exam.dayOfMonth, existing)
    }
    return map
  }, [])

  const nextExam = useMemo(() => {
    const upcoming = chronologicalExams.find(
      (c) => new Date(`${c.exam.dateISO}T${c.exam.time}:00+03:00`).getTime() > nowTick
    )
    return upcoming ?? chronologicalExams[0]
  }, [nowTick])

  const countdown = useMemo(
    () => getCountdown(`${nextExam.exam.dateISO}T${nextExam.exam.time}:00+03:00`),
    [nextExam, nowTick]
  )

  const selectedDayExams = examsByDay.get(selectedDay) ?? []

  return (
    <section id="sinav-takvimi" className="scroll-mt-32">
      {/* Section Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p
            className="font-mono-tech mb-1.5 text-xs font-medium tracking-widest uppercase"
            style={{ color: 'var(--accent)' }}
          >
            Ocak 2027 · Dönem Sonu Sınav Programı
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Sınav Takvimi
          </h2>
        </div>

        {/* View switcher */}
        <div
          className="inline-flex self-start rounded-lg border p-1 sm:self-auto"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border)',
          }}
        >
          <button
            type="button"
            onClick={() => setViewMode('calendar')}
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
            style={{
              backgroundColor: viewMode === 'calendar' ? 'var(--accent)' : 'transparent',
              color: viewMode === 'calendar' ? 'var(--accent-ink)' : 'var(--text-secondary)',
            }}
          >
            <CalendarDays className="h-3.5 w-3.5" />
            Takvim Görünümü
          </button>
          <button
            type="button"
            onClick={() => setViewMode('timeline')}
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
            style={{
              backgroundColor: viewMode === 'timeline' ? 'var(--accent)' : 'transparent',
              color: viewMode === 'timeline' ? 'var(--accent-ink)' : 'var(--text-secondary)',
            }}
          >
            <List className="h-3.5 w-3.5" />
            Liste Görünümü
          </button>
        </div>
      </div>

      {/* Live Countdown Strip for Next Exam */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex flex-col justify-between gap-4 rounded-xl border p-4 sm:p-5 lg:flex-row lg:items-center"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="font-mono-tech inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-semibold uppercase"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              Sıradaki Sınav
            </span>
            <span
              className="font-mono-tech text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              {nextExam.code} · {nextExam.exam.dateLabel} ({nextExam.exam.weekdayLabel}) · {nextExam.exam.time}
            </span>
          </div>
          <h3 className="font-display text-lg font-bold tracking-tight sm:text-xl">
            {nextExam.fullName}
          </h3>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            {nextExam.exam.location} — {nextExam.exam.officialInstructor}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!countdown.completed ? (
            <div className="flex items-center gap-2">
              {[
                { val: countdown.days, label: 'GÜN' },
                { val: countdown.hours, label: 'SAAT' },
                { val: countdown.minutes, label: 'DK' },
                { val: countdown.seconds, label: 'SN' },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex min-w-[54px] flex-col items-center rounded-lg border px-2.5 py-2"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <span className="font-mono-tech tabular-nums text-lg font-bold leading-none sm:text-xl">
                    {String(unit.val).padStart(2, '0')}
                  </span>
                  <span
                    className="font-mono-tech mt-1 text-[9px] tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <span
              className="font-mono-tech rounded-md border px-3 py-2 text-xs"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--text-secondary)',
              }}
            >
              Sınav dönemi tamamlandı
            </span>
          )}

          <Link
            to={`/ders/${nextExam.slug}`}
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            Derse Git
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {viewMode === 'calendar' ? (
          <motion.div
            key="calendar-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            {/* Interactive January 2027 Grid */}
            <div
              className="rounded-xl border p-4 sm:p-5 lg:col-span-7"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <span className="font-display text-lg font-bold">Ocak 2027</span>
                  <span
                    className="font-mono-tech ml-2 text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    8 Final Sınavı
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="font-mono-tech flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                    <span
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    Sınav Günü
                  </span>
                </div>
              </div>

              <div className="mb-2 grid grid-cols-7 gap-1.5">
                {WEEKDAYS.map((day) => (
                  <div
                    key={day}
                    className="font-mono-tech py-1 text-center text-[11px] font-medium uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: JAN_2027_START_OFFSET }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-14 rounded-lg sm:h-16" />
                ))}

                {Array.from({ length: JAN_2027_DAYS }).map((_, i) => {
                  const day = i + 1
                  const dayExams = examsByDay.get(day)
                  const hasExam = Boolean(dayExams && dayExams.length > 0)
                  const isSelected = selectedDay === day

                  return (
                    <motion.button
                      key={day}
                      type="button"
                      whileHover={hasExam ? { scale: 1.04 } : undefined}
                      whileTap={hasExam ? { scale: 0.97 } : undefined}
                      onClick={() => hasExam && setSelectedDay(day)}
                      disabled={!hasExam}
                      className="relative flex h-14 flex-col items-start justify-between rounded-lg border p-2 text-left transition-colors sm:h-16"
                      style={{
                        backgroundColor: isSelected
                          ? 'var(--accent)'
                          : hasExam
                            ? 'var(--accent-soft)'
                            : 'var(--bg-elevated)',
                        borderColor: isSelected
                          ? 'var(--accent)'
                          : hasExam
                            ? 'color-mix(in srgb, var(--accent) 45%, var(--border))'
                            : 'var(--border)',
                        color: isSelected
                          ? 'var(--accent-ink)'
                          : hasExam
                            ? 'var(--text-primary)'
                            : 'var(--text-muted)',
                        opacity: hasExam ? 1 : 0.55,
                        cursor: hasExam ? 'pointer' : 'default',
                      }}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="font-mono-tech tabular-nums text-xs font-semibold">
                          {String(day).padStart(2, '0')}
                        </span>
                        {hasExam && !isSelected && (
                          <span className="relative flex h-2 w-2">
                            <span
                              className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full"
                              style={{ backgroundColor: 'var(--accent)' }}
                            />
                            <span
                              className="relative inline-flex h-2 w-2 rounded-full"
                              style={{ backgroundColor: 'var(--accent)' }}
                            />
                          </span>
                        )}
                      </div>

                      {hasExam && dayExams && (
                        <div className="w-full overflow-hidden">
                          <span className="font-mono-tech block truncate text-[9px] font-semibold leading-tight sm:text-[10px]">
                            {dayExams.length > 1
                              ? `${dayExams.length} Sınav`
                              : dayExams[0].code}
                          </span>
                        </div>
                      )}
                    </motion.button>
                  )
                })}
              </div>
            </div>

            {/* Selected Day Details Panel */}
            <div
              className="flex flex-col rounded-xl border p-4 sm:p-5 lg:col-span-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div
                className="mb-4 flex items-center justify-between border-b pb-3"
                style={{ borderColor: 'var(--border)' }}
              >
                <div>
                  <span
                    className="font-mono-tech text-[11px] uppercase"
                    style={{ color: 'var(--accent)' }}
                  >
                    Seçili Tarih Detayı
                  </span>
                  <h3 className="font-display text-xl font-bold">
                    {String(selectedDay).padStart(2, '0')}.01.2027{' '}
                    {selectedDayExams[0] ? `— ${selectedDayExams[0].exam.weekdayLabel}` : ''}
                  </h3>
                </div>
                <span
                  className="font-mono-tech rounded border px-2 py-1 text-xs"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {selectedDayExams.length} Sınav
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedDay}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-1 flex-col gap-3"
                >
                  {selectedDayExams.map((course) => {
                    const readyLabel =
                      course.materials.length > 0
                        ? `${course.materials.length} Dosya Hazır`
                        : course.questions.length > 0
                          ? `${course.questions.length} Soru Hazır`
                          : 'İçerik Bekleniyor'
                    const hasContent =
                      course.materials.length > 0 || course.questions.length > 0

                    return (
                      <div
                        key={course.slug}
                        className="flex flex-col justify-between gap-3 rounded-lg border p-4"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        <div>
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <span
                              className="font-mono-tech rounded px-2 py-0.5 text-xs font-semibold"
                              style={{
                                backgroundColor: 'var(--accent-soft)',
                                color: 'var(--accent)',
                              }}
                            >
                              {course.code}
                            </span>
                            <span
                              className="font-mono-tech text-xs font-medium"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              {course.exam.examType}
                            </span>
                          </div>

                          <h4 className="font-display text-base font-bold sm:text-lg">
                            {course.fullName}
                          </h4>
                          <p
                            className="font-mono-tech mt-0.5 text-xs"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            Menü: {course.navLabel}
                          </p>

                          <div
                            className="mt-3 space-y-1.5 text-xs"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            <div className="flex items-center gap-2">
                              <Clock className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                              <span className="font-mono-tech tabular-nums font-semibold">
                                Saat {course.exam.time}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                              <span>{course.exam.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <User className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                              <span>{course.exam.officialInstructor}</span>
                            </div>
                          </div>
                        </div>

                        <div
                          className="flex items-center justify-between border-t pt-3"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <span
                            className="font-mono-tech text-[11px] font-medium"
                            style={{ color: hasContent ? 'var(--success)' : 'var(--text-muted)' }}
                          >
                            {readyLabel}
                          </span>
                          <Link
                            to={`/ders/${course.slug}`}
                            className="font-mono-tech inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-strong)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            Çalışma Sayfası
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    )
                  })}
                </motion.div>
              </AnimatePresence>

              {/* Quick day jump pills */}
              <div
                className="mt-4 border-t pt-3"
                style={{ borderColor: 'var(--border)' }}
              >
                <span
                  className="font-mono-tech mb-2 block text-[10px] tracking-wider uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Sınav Günlerine Hızlı Geçiş
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[5, 7, 11, 12, 13, 14, 15].map((d) => {
                    const active = selectedDay === d
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setSelectedDay(d)}
                        className="font-mono-tech tabular-nums rounded border px-2 py-1 text-[11px] font-medium transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--accent)' : 'var(--bg-elevated)',
                          borderColor: active ? 'var(--accent)' : 'var(--border)',
                          color: active ? 'var(--accent-ink)' : 'var(--text-secondary)',
                        }}
                      >
                        {String(d).padStart(2, '0')} Oca
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="timeline-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden rounded-xl border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead>
                  <tr
                    className="font-mono-tech border-b text-[11px] tracking-wider uppercase"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <th className="px-4 py-3 font-semibold">Tarih</th>
                    <th className="px-4 py-3 font-semibold">Saat</th>
                    <th className="px-4 py-3 font-semibold">Ders Kodu</th>
                    <th className="px-4 py-3 font-semibold">Ders Adı</th>
                    <th className="px-4 py-3 font-semibold">Sınav Yeri</th>
                    <th className="px-4 py-3 font-semibold">Öğretim Elemanı</th>
                    <th className="px-4 py-3 text-right font-semibold">Sayfa</th>
                  </tr>
                </thead>
                <tbody>
                  {chronologicalExams.map((course, idx) => (
                    <motion.tr
                      key={course.slug}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.22 }}
                      className="group border-b transition-colors last:border-b-0"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <td className="font-mono-tech tabular-nums px-4 py-3.5 text-xs font-semibold">
                        <div>{course.exam.dateLabel}</div>
                        <div className="text-[10px] font-normal" style={{ color: 'var(--text-muted)' }}>
                          {course.exam.weekdayLabel}
                        </div>
                      </td>
                      <td className="font-mono-tech tabular-nums px-4 py-3.5 text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                        {course.exam.time}
                      </td>
                      <td className="font-mono-tech px-4 py-3.5 text-xs font-medium">
                        {course.code}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-semibold">{course.fullName}</div>
                        <div className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          {course.exam.examType}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {course.exam.location}
                      </td>
                      <td className="px-4 py-3.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {course.exam.officialInstructor}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Link
                          to={`/ders/${course.slug}`}
                          className="font-mono-tech inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            borderColor: 'var(--border-strong)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          Aç
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
