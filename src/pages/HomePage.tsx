import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, BookOpen, Calendar, FileText, HelpCircle } from 'lucide-react'
import { courses } from '../data/courses'
import { InteractivePlayground } from '../components/InteractivePlayground'
import { ExamCalendar } from '../components/ExamCalendar'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.055 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
}

export function HomePage() {
  const totalFiles = courses.reduce((acc, c) => acc + c.materials.length, 0)
  const totalQuestions = courses.reduce((acc, c) => acc + c.questions.length, 0)

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* HERO SECTION */}
      <section className="mb-16 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Left: Editorial Software-Focused Department Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between rounded-xl border p-6 sm:p-8 lg:col-span-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span
                className="font-mono-tech inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'color-mix(in srgb, var(--accent) 35%, transparent)',
                  color: 'var(--accent)',
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                2026–2027 · Güz Dönemi Finaller
              </span>
              <span
                className="font-mono-tech rounded-md border px-2.5 py-1 text-[11px]"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-muted)',
                }}
              >
                2. Sınıf
              </span>
            </div>

            <p
              className="font-mono-tech mb-2 text-xs font-semibold tracking-widest uppercase sm:text-sm"
              style={{ color: 'var(--text-secondary)' }}
            >
              Bilişim Teknolojileri Meslek Yüksekokulu
            </p>

            <h1 className="font-display text-4xl font-extrabold tracking-tight leading-[1.04] sm:text-5xl xl:text-[3.4rem]">
              Ön-Yüz Yazılım{' '}
              <span className="relative inline-block" style={{ color: 'var(--accent)' }}>
                Geliştirme
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.35, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 -bottom-1 left-0 h-[3px] origin-left rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </span>
            </h1>

            <p
              className="mt-5 max-w-xl text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              2. Sınıf Güz Dönemi final sınavları için merkezi ders çalışma arşivi. Ders
              sunumları, video anlatımlar, çıkmış sorular ve Ocak 2027 sınav takvimi tek
              bir çalışma alanında.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/ders/bulut"
                className="font-mono-tech inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                Bulut(Salih) Dosyaları
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/ders/etik"
                className="font-mono-tech inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                Etik(Tültiyeninyo) Testi
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('sinav-takvimi')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: 'transparent',
                  borderColor: 'var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                Sınav Takvimi
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Bottom live metrics bar */}
          <div
            className="mt-8 grid grid-cols-3 gap-3 border-t pt-5"
            style={{ borderColor: 'var(--border)' }}
          >
            <div>
              <span className="font-mono-tech tabular-nums block text-xl font-bold sm:text-2xl">
                {courses.length}
              </span>
              <span
                className="font-mono-tech text-[11px] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Final Dersi
              </span>
            </div>
            <div>
              <span className="font-mono-tech tabular-nums block text-xl font-bold sm:text-2xl">
                {totalFiles}
              </span>
              <span
                className="font-mono-tech text-[11px] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Yüklü Materyal
              </span>
            </div>
            <div>
              <span className="font-mono-tech tabular-nums block text-xl font-bold sm:text-2xl">
                {totalQuestions}
              </span>
              <span
                className="font-mono-tech text-[11px] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Çalışma Sorusu
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right: Playable Interactive Canvas Lab */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <InteractivePlayground />
        </motion.div>
      </section>

      {/* ANIMATED EXAM CALENDAR */}
      <div className="mb-16">
        <ExamCalendar />
      </div>

      {/* COURSE DIRECTORY */}
      <section id="dersler">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p
              className="font-mono-tech mb-1.5 text-xs font-medium tracking-widest uppercase"
              style={{ color: 'var(--accent)' }}
            >
              Çalışma Alanları
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Ders Seçenekleri
            </h2>
          </div>
          <p className="font-mono-tech text-xs" style={{ color: 'var(--text-muted)' }}>
            Materyal yüklendikçe ders sayfaları otomatik güncellenir
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {courses.map((course) => {
            const hasMaterials = course.materials.length > 0
            const hasQuestions = course.questions.length > 0
            const hasContent = hasMaterials || hasQuestions

            return (
              <motion.div key={course.slug} variants={itemVariants}>
                <Link
                  to={`/ders/${course.slug}`}
                  className="group flex h-full flex-col justify-between rounded-xl border p-5 transition-all duration-200 hover:-translate-y-1"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: hasContent
                      ? 'color-mix(in srgb, var(--accent) 32%, var(--border))'
                      : 'var(--border)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className="font-mono-tech rounded border px-2 py-0.5 text-[11px] font-semibold"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {course.code}
                      </span>

                      <span
                        className="font-mono-tech inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[10px] font-semibold uppercase"
                        style={{
                          backgroundColor: hasContent ? 'var(--success-bg)' : 'var(--bg-elevated)',
                          color: hasContent ? 'var(--success)' : 'var(--text-muted)',
                        }}
                      >
                        {hasMaterials ? (
                          <>
                            <FileText className="h-3 w-3" />
                            {course.materials.length} Dosya
                          </>
                        ) : hasQuestions ? (
                          <>
                            <HelpCircle className="h-3 w-3" />
                            {course.questions.length} Soru
                          </>
                        ) : (
                          <>
                            <BookOpen className="h-3 w-3" />
                            Boş
                          </>
                        )}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold tracking-tight transition-colors group-hover:text-[var(--accent)]">
                      {course.navLabel}
                    </h3>
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {course.fullName}
                    </p>
                  </div>

                  <div
                    className="mt-5 flex items-center justify-between border-t pt-3 text-xs"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <span
                      className="font-mono-tech tabular-nums flex items-center gap-1.5 text-[11px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                      {course.exam.dateLabel} · {course.exam.time}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: 'var(--accent)' }}
                    />
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </section>
    </div>
  )
}
