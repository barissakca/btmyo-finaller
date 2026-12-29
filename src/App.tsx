import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { CursorBubble } from './components/CursorBubble'
import { Navbar } from './components/Navbar'
import { HomePage } from './pages/HomePage'
import { CoursePage } from './pages/CoursePage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function Footer() {
  return (
    <footer
      className="mt-12 border-t"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 75%, transparent)',
      }}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-2 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="font-mono-tech text-xs" style={{ color: 'var(--text-secondary)' }}>
          Bilişim Teknolojileri Meslek Yüksekokulu · Ön-Yüz Yazılım Geliştirme
        </div>
        <div className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
          2. Sınıf Güz Dönemi Finaller · 2026–2027
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <CursorBubble />
        <div className="blueprint-grid flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/ders/:slug" element={<CoursePage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  )
}
