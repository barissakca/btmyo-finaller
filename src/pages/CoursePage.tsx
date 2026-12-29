import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Clock, FolderOpen, MapPin, User } from 'lucide-react'
import { getCourseBySlug } from '../data/courses'
import { StudyMaterialsViewer } from '../components/StudyMaterialsViewer'
import { QuizSection } from '../components/QuizSection'

export function CoursePage() {
  const { slug } = useParams<{ slug: string }>()
  const course = getCourseBySlug(slug)

  if (!course) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="font-mono-tech text-xs uppercase" style={{ color: 'var(--accent)' }}>
          404 · Ders Bulunamadı
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold">Aradığınız ders sayfası mevcut değil.</h1>
        <Link
          to="/"
          className="font-mono-tech mt-6 inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Anasayfaya Dön
        </Link>
      </div>
    )
  }

  const hasMaterials = course.materials.length > 0
  const hasQuestions = course.questions.length > 0
  const isEmpty = !hasMaterials && !hasQuestions

  return (
    <motion.div
      key={course.slug}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Breadcrumb */}
      <div className="mb-5">
        <Link
          to="/"
          className="font-mono-tech inline-flex items-center gap-1.5 text-xs font-medium transition-colors hover:opacity-80"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Anasayfa / {course.code}
        </Link>
      </div>

      {/* Course Header Card */}
      <section
        className="mb-8 rounded-xl border p-6 sm:p-7"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2.5 flex flex-wrap items-center gap-2">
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
                className="font-mono-tech rounded border px-2 py-0.5 text-[11px]"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                {course.navLabel}
              </span>
              <span
                className="font-mono-tech text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                {course.exam.examType}
              </span>
            </div>

            <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
              {course.fullName}
            </h1>
          </div>

          {/* Exam metadata strip */}
          <div
            className="grid grid-cols-1 gap-3 rounded-lg border p-3.5 text-xs sm:grid-cols-2 lg:min-w-[430px]"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
              <span className="font-mono-tech tabular-nums font-semibold">
                {course.exam.dateLabel} ({course.exam.weekdayLabel})
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
              <span className="font-mono-tech tabular-nums font-semibold">
                Saat {course.exam.time}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
              <span style={{ color: 'var(--text-secondary)' }}>{course.exam.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
              <span style={{ color: 'var(--text-secondary)' }}>{course.exam.officialInstructor}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content Area */}
      {hasMaterials && (
        <section className="mb-10">
          <StudyMaterialsViewer courseSlug={course.slug} materials={course.materials} />
        </section>
      )}

      {hasQuestions && (
        <section className="mb-10">
          <QuizSection courseSlug={course.slug} questions={course.questions} />
        </section>
      )}

      {isEmpty && (
        <section
          className="flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-20 text-center"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <div
            className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border)',
              color: 'var(--text-muted)',
            }}
          >
            <FolderOpen className="h-5 w-5" />
          </div>
          <h2 className="font-display text-lg font-bold">Henüz Ders İçeriği Eklenmedi</h2>
          <p
            className="mt-2 max-w-md text-xs leading-relaxed sm:text-sm"
            style={{ color: 'var(--text-secondary)' }}
          >
            {course.fullName} ({course.code}) dersi için PDF sunumlar, notlar veya çalışma
            soruları paylaşıldığında doğrudan bu sayfada açılabilir ve önizlenebilir olarak
            yer alacaktır.
          </p>
        </section>
      )}
    </motion.div>
  )
}
