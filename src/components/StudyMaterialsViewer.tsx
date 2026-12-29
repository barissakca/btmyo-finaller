import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Film,
  Maximize2,
  Search,
  X,
} from 'lucide-react'
import type { StudyMaterial } from '../types'
import { formatBytes } from '../data/courses'

interface StudyMaterialsViewerProps {
  courseSlug: string
  materials: StudyMaterial[]
}

export function StudyMaterialsViewer({ courseSlug, materials }: StudyMaterialsViewerProps) {
  const storageKey = `btmyo-studied-${courseSlug}`

  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<'all' | 'pdf' | 'video'>('all')
  const [activeId, setActiveId] = useState<string>(materials[0]?.id ?? '')
  const [fullscreen, setFullscreen] = useState(false)
  const [studiedIds, setStudiedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      return raw ? (JSON.parse(raw) as string[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(studiedIds))
    } catch {
      // ignore storage errors
    }
  }, [storageKey, studiedIds])

  useEffect(() => {
    if (!materials.some((m) => m.id === activeId)) {
      setActiveId(materials[0]?.id ?? '')
    }
  }, [materials, activeId])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && fullscreen) {
        setFullscreen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [fullscreen])

  const counts = useMemo(() => {
    const pdf = materials.filter((m) => m.type === 'pdf').length
    const video = materials.filter((m) => m.type === 'video').length
    return { all: materials.length, pdf, video }
  }, [materials])

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR')
    return materials.filter((m) => {
      if (typeFilter !== 'all' && m.type !== typeFilter) return false
      if (!q) return true
      return (
        m.title.toLocaleLowerCase('tr-TR').includes(q) ||
        m.originalFileName.toLocaleLowerCase('tr-TR').includes(q) ||
        (m.category ?? '').toLocaleLowerCase('tr-TR').includes(q)
      )
    })
  }, [materials, query, typeFilter])

  const activeItem =
    materials.find((m) => m.id === activeId) ?? filtered[0] ?? materials[0]

  const currentFilteredIndex = filtered.findIndex((m) => m.id === activeItem?.id)

  const goPrev = () => {
    if (filtered.length === 0) return
    const idx = currentFilteredIndex <= 0 ? filtered.length - 1 : currentFilteredIndex - 1
    setActiveId(filtered[idx].id)
  }

  const goNext = () => {
    if (filtered.length === 0) return
    const idx = currentFilteredIndex >= filtered.length - 1 ? 0 : currentFilteredIndex + 1
    setActiveId(filtered[idx].id)
  }

  const toggleStudied = (id: string) => {
    setStudiedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const studiedPercent =
    materials.length > 0 ? Math.round((studiedIds.length / materials.length) * 100) : 0

  if (!activeItem) return null

  const isStudied = studiedIds.includes(activeItem.id)

  return (
    <div className="space-y-5">
      {/* Top filter & progress toolbar */}
      <div
        className="flex flex-col justify-between gap-4 rounded-xl border p-4 lg:flex-row lg:items-center"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all' as const, label: `Tümü (${counts.all})` },
            { id: 'pdf' as const, label: `PDF (${counts.pdf})` },
            { id: 'video' as const, label: `Video (${counts.video})` },
          ].map((tab) => {
            const active = typeFilter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTypeFilter(tab.id)}
                className="font-mono-tech rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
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
        </div>

        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          {/* Search input */}
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Dosya veya konu ara..."
              className="w-full rounded-md border py-1.5 pr-3 pl-8 text-xs focus:outline-none"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          {/* Studied progress */}
          <div className="flex shrink-0 items-center gap-2.5">
            <div
              className="h-2 w-24 overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--bg-surface-alt)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${studiedPercent}%`,
                  backgroundColor: 'var(--success)',
                }}
              />
            </div>
            <span
              className="font-mono-tech tabular-nums text-xs font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              {studiedIds.length}/{materials.length} çalışıldı
            </span>
          </div>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: File List */}
        <div
          className="flex flex-col overflow-hidden rounded-xl border lg:col-span-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div
            className="flex items-center justify-between border-b px-4 py-3"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            <span
              className="font-mono-tech text-[11px] font-semibold tracking-wider uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              Ders Dosyaları ({filtered.length})
            </span>
            <span className="font-mono-tech text-[10px]" style={{ color: 'var(--text-muted)' }}>
              Açmak için seçin
            </span>
          </div>

          <div className="max-h-[420px] divide-y overflow-y-auto lg:max-h-[680px]" style={{ borderColor: 'var(--border)' }}>
            {filtered.length === 0 ? (
              <div className="p-6 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                Arama kriterine uygun dosya bulunamadı.
              </div>
            ) : (
              filtered.map((item, idx) => {
                const selected = item.id === activeItem.id
                const done = studiedIds.includes(item.id)
                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-2.5 px-3.5 py-3 transition-colors"
                    style={{
                      backgroundColor: selected ? 'var(--accent-soft)' : 'transparent',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleStudied(item.id)}
                      aria-label={done ? 'Çalışıldı işaretini kaldır' : 'Çalışıldı olarak işaretle'}
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors"
                      style={{
                        backgroundColor: done ? 'var(--success)' : 'var(--bg-elevated)',
                        borderColor: done ? 'var(--success)' : 'var(--border-strong)',
                        color: '#ffffff',
                      }}
                    >
                      {done && <Check className="h-3 w-3" strokeWidth={3} />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className="font-mono-tech inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase"
                          style={{
                            backgroundColor:
                              item.type === 'video' ? 'var(--accent-soft)' : 'var(--accent-2-soft)',
                            color: item.type === 'video' ? 'var(--accent)' : 'var(--accent-2)',
                          }}
                        >
                          {item.type === 'video' ? (
                            <Film className="h-2.5 w-2.5" />
                          ) : (
                            <FileText className="h-2.5 w-2.5" />
                          )}
                          {item.type === 'video' ? 'MP4' : 'PDF'}
                        </span>
                        <span
                          className="font-mono-tech tabular-nums text-[10px]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          #{String(idx + 1).padStart(2, '0')} · {formatBytes(item.sizeBytes)}
                        </span>
                      </div>

                      <div
                        className="mt-1 text-xs font-semibold leading-snug sm:text-[13px]"
                        style={{
                          color: selected ? 'var(--accent)' : 'var(--text-primary)',
                        }}
                      >
                        {item.title}
                      </div>

                      {item.category && (
                        <div
                          className="font-mono-tech mt-0.5 text-[10px]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {item.category}
                        </div>
                      )}
                    </button>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* Right: Embedded Interactive Preview Stage */}
        <div
          className="flex flex-col overflow-hidden rounded-xl border lg:col-span-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          {/* Preview Header Bar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span
                  className="font-mono-tech rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase"
                  style={{
                    backgroundColor:
                      activeItem.type === 'video' ? 'var(--accent-soft)' : 'var(--accent-2-soft)',
                    color: activeItem.type === 'video' ? 'var(--accent)' : 'var(--accent-2)',
                  }}
                >
                  {activeItem.type === 'video' ? 'Video Anlatım' : 'PDF Önizleme'}
                </span>
                <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {formatBytes(activeItem.sizeBytes)}
                </span>
              </div>
              <h3 className="font-display mt-1 truncate text-base font-bold sm:text-lg">
                {activeItem.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                title="Önceki dosya"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                title="Sonraki dosya"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => toggleStudied(activeItem.id)}
                className="font-mono-tech inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-[11px] font-medium transition-colors"
                style={{
                  backgroundColor: isStudied ? 'var(--success-bg)' : 'var(--bg-surface)',
                  borderColor: isStudied ? 'var(--success-border)' : 'var(--border)',
                  color: isStudied ? 'var(--success)' : 'var(--text-secondary)',
                }}
              >
                <Check className="h-3.5 w-3.5" />
                {isStudied ? 'Çalışıldı' : 'İşaretle'}
              </button>

              <button
                type="button"
                onClick={() => setFullscreen(true)}
                className="font-mono-tech inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-[11px] font-medium transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Genişlet</span>
              </button>

              <a
                href={activeItem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-[11px] font-medium transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Yeni Sekme</span>
              </a>

              <a
                href={activeItem.url}
                download={activeItem.originalFileName}
                className="font-mono-tech inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-[11px] font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                <Download className="h-3.5 w-3.5" />
                İndir
              </a>
            </div>
          </div>

          {/* Preview Body */}
          <div className="relative flex-1" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
            {activeItem.type === 'pdf' ? (
              <iframe
                key={activeItem.id}
                src={`${activeItem.url}#view=FitH`}
                title={activeItem.title}
                className="h-[560px] w-full border-0 lg:h-[640px]"
              />
            ) : (
              <div className="flex h-[420px] items-center justify-center bg-black p-3 lg:h-[640px]">
                <video
                  key={activeItem.id}
                  controls
                  playsInline
                  preload="metadata"
                  className="max-h-full w-full rounded-lg outline-none"
                >
                  <source src={activeItem.url} type="video/mp4" />
                  Tarayıcınız video oynatmayı desteklemiyor.
                </video>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Modal Viewer */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col p-3 sm:p-5"
            style={{ backgroundColor: 'rgba(11, 13, 16, 0.85)', backdropFilter: 'blur(6px)' }}
          >
            <div
              className="flex h-full flex-col overflow-hidden rounded-xl border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div
                className="flex items-center justify-between gap-3 border-b px-4 py-3"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                <div className="min-w-0">
                  <h4 className="font-display truncate text-sm font-bold sm:text-base">
                    {activeItem.title}
                  </h4>
                  <p className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {activeItem.originalFileName} · {formatBytes(activeItem.sizeBytes)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={activeItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Yeni Sekme
                  </a>
                  <button
                    type="button"
                    onClick={() => setFullscreen(false)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                    aria-label="Tam ekrandan çık"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-hidden">
                {activeItem.type === 'pdf' ? (
                  <iframe
                    src={`${activeItem.url}#view=FitH`}
                    title={activeItem.title}
                    className="h-full w-full border-0"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-black p-4">
                    <video controls autoPlay playsInline className="max-h-full w-full">
                      <source src={activeItem.url} type="video/mp4" />
                    </video>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
