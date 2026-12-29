import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, Moon, Sun, Terminal, X } from 'lucide-react'
import { courses } from '../data/courses'
import { useTheme } from '../context/ThemeContext'

export function Navbar() {
  const location = useLocation()
  const { theme, toggleTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)

  const isHome = location.pathname === '/'

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 86%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      {/* Top utility row */}
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-md border transition-transform duration-200 group-hover:scale-105"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--accent)',
              }}
            >
              <Terminal className="h-4 w-4" strokeWidth={2} />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-tight sm:text-base">
                BTMYO <span style={{ color: 'var(--accent)' }}>/</span> ÖYG
              </span>
              <span
                className="font-mono-tech mt-0.5 text-[10px] tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                2. Sınıf · Güz Finalleri
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/"
            className="font-mono-tech hidden rounded-md border px-3 py-1.5 text-xs font-medium transition-colors sm:inline-flex"
            style={{
              backgroundColor: isHome ? 'var(--accent)' : 'var(--bg-surface)',
              borderColor: isHome ? 'var(--accent)' : 'var(--border)',
              color: isHome ? 'var(--accent-ink)' : 'var(--text-secondary)',
            }}
          >
            Anasayfa
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Açık moda geç' : 'Koyu moda geç'}
            className="inline-flex h-9 items-center gap-2 rounded-md border px-3 text-xs font-medium transition-colors hover:opacity-90"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span className="font-mono-tech hidden sm:inline">Açık Mod</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span className="font-mono-tech hidden sm:inline">Koyu Mod</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Ders menüsünü aç"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border lg:hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Desktop horizontal course bar */}
      <nav
        aria-label="Dersler"
        className="hidden border-t lg:block"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'color-mix(in srgb, var(--bg-surface) 72%, transparent)',
        }}
      >
        <div className="no-scrollbar mx-auto flex max-w-[1440px] items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6 lg:px-8">
          {courses.map((course) => {
            const path = `/ders/${course.slug}`
            const active = location.pathname === path
            const hasContent = course.materials.length > 0 || course.questions.length > 0

            return (
              <Link
                key={course.slug}
                to={path}
                className="relative flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-colors"
                style={{
                  color: active ? 'var(--accent-ink)' : 'var(--text-secondary)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="activeCoursePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
                <span className="relative z-10">{course.navLabel}</span>
                {hasContent && (
                  <span
                    className="relative z-10 h-1.5 w-1.5 rounded-full"
                    title="Çalışma içeriği mevcut"
                    style={{
                      backgroundColor: active ? 'var(--accent-ink)' : 'var(--success)',
                    }}
                  />
                )}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Mobile collapsible course drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t lg:hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="grid grid-cols-1 gap-1 p-3 sm:grid-cols-2">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="font-mono-tech flex items-center justify-between rounded-md border px-3 py-2 text-xs font-medium"
                style={{
                  backgroundColor: isHome ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                  borderColor: isHome ? 'var(--accent)' : 'var(--border)',
                  color: isHome ? 'var(--accent)' : 'var(--text-primary)',
                }}
              >
                <span>Anasayfa</span>
                <span>/</span>
              </Link>
              {courses.map((course) => {
                const path = `/ders/${course.slug}`
                const active = location.pathname === path
                const hasContent = course.materials.length > 0 || course.questions.length > 0
                return (
                  <Link
                    key={course.slug}
                    to={path}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-md border px-3 py-2 text-xs font-medium"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'var(--bg-elevated)',
                      borderColor: active ? 'var(--accent)' : 'var(--border)',
                      color: active ? 'var(--accent-ink)' : 'var(--text-primary)',
                    }}
                  >
                    <span className="truncate">{course.navLabel}</span>
                    <span className="font-mono-tech ml-2 flex shrink-0 items-center gap-1.5 text-[10px] opacity-80">
                      {hasContent && (
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: active ? 'var(--accent-ink)' : 'var(--success)',
                          }}
                        />
                      )}
                      {course.code}
                    </span>
                  </Link>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
