import type { Course } from '../types'
import { bulutMaterials } from './bulutMaterials'
import { etikQuestions } from './etikQuestions'

export const courses: Course[] = [
  {
    slug: 'bulut',
    navLabel: 'Bulut(Salih)',
    code: 'ÖYG114',
    fullName: 'Bulut Bilişim Uygulamaları',
    exam: {
      dateISO: '2027-01-05',
      dateLabel: '05.01.2027',
      dayOfMonth: 5,
      weekdayLabel: 'Salı',
      time: '10:00',
      examType: 'Dön.Son.S.',
      location: 'Bilişim Bloğu - Bilişim Bloğu 208',
      roomShort: 'Bilişim 208',
      officialInstructor: 'Öğr. Gör. Salih GÜMÜŞ',
    },
    materials: bulutMaterials,
    questions: [],
  },
  {
    slug: 'bilg-teknoloji-web-m',
    navLabel: 'BilgTeknolojiWebM.(Salih)',
    code: 'ÖYG227',
    fullName: 'Bilgisayar Teknolojileri ve Web Mimarisi',
    exam: {
      dateISO: '2027-01-07',
      dateLabel: '07.01.2027',
      dayOfMonth: 7,
      weekdayLabel: 'Perşembe',
      time: '10:00',
      examType: 'Dön.Son.S.',
      location: 'Bilişim Bloğu - Bilişim Bloğu 111',
      roomShort: 'Bilişim 111',
      officialInstructor: 'Öğr. Gör. Salih GÜMÜŞ',
    },
    materials: [],
    questions: [],
  },
  {
    slug: 'modern-js',
    navLabel: 'Modern JS(Nese)',
    code: 'ÖYG225',
    fullName: 'Modern Javascript Mimarileri',
    exam: {
      dateISO: '2027-01-11',
      dateLabel: '11.01.2027',
      dayOfMonth: 11,
      weekdayLabel: 'Pazartesi',
      time: '10:00',
      examType: 'Dön.Son.S.',
      location: 'Bilişim Bloğu - Bilişim Bloğu 108',
      roomShort: 'Bilişim 108',
      officialInstructor: 'Öğr. Gör. Dr. Neşe AGUN',
    },
    materials: [],
    questions: [],
  },
  {
    slug: 'web-guvenligi',
    navLabel: 'Web Güvenliği (Okan)',
    code: 'AYG108',
    fullName: 'Web Güvenliği',
    exam: {
      dateISO: '2027-01-12',
      dateLabel: '12.01.2027',
      dayOfMonth: 12,
      weekdayLabel: 'Salı',
      time: '15:00',
      examType: 'Dön.Son.S.',
      location: 'Bilişim Bloğu - Bilişim Bloğu 111',
      roomShort: 'Bilişim 111',
      officialInstructor: 'Doç. Dr. Özer ÇELİK',
    },
    materials: [],
    questions: [],
  },
  {
    slug: 'seo',
    navLabel: 'SEO(Nese)',
    code: 'ÖYG223',
    fullName: 'Arama Motoru Optimizasyonu ve Web Analitiği',
    exam: {
      dateISO: '2027-01-13',
      dateLabel: '13.01.2027',
      dayOfMonth: 13,
      weekdayLabel: 'Çarşamba',
      time: '14:00',
      examType: 'Dön.Son.S.',
      location: 'Bilişim Bloğu - Bilişim Bloğu 108',
      roomShort: 'Bilişim 108',
      officialInstructor: 'Öğr. Gör. Dr. Neşe AGUN',
    },
    materials: [],
    questions: [],
  },
  {
    slug: 'yapay-zeka',
    navLabel: 'YapayZeka(Guvenc)',
    code: 'ÖYG213',
    fullName: 'Yapay Zeka Destekli Yazılım Geliştirme',
    exam: {
      dateISO: '2027-01-14',
      dateLabel: '14.01.2027',
      dayOfMonth: 14,
      weekdayLabel: 'Perşembe',
      time: '15:00',
      examType: 'Dön.Son.S.',
      location: 'Bilişim Bloğu - Bilişim Bloğu 111',
      roomShort: 'Bilişim 111',
      officialInstructor: 'Öğr. Gör. Güvenç USANMAZ',
    },
    materials: [],
    questions: [],
  },
  {
    slug: 'etik',
    navLabel: 'Etik(Tültiyeninyo)',
    code: 'ETK215',
    fullName: 'Etik Davranış',
    exam: {
      dateISO: '2027-01-15',
      dateLabel: '15.01.2027',
      dayOfMonth: 15,
      weekdayLabel: 'Cuma',
      time: '10:00',
      examType: 'Dön.Son.S.',
      location: 'Bilişim Bloğu - Bilişim Bloğu 106',
      roomShort: 'Bilişim 106',
      officialInstructor: 'Dr.Öğr.Üyesi Lütfiye YAŞAR BİLİCİ',
    },
    materials: [],
    questions: etikQuestions,
  },
  {
    slug: 'insan-bilgisayar',
    navLabel: 'İnsan-Bilgisayar(Özlem)',
    code: 'AYG213(A)',
    fullName: 'İnsan-Bilgisayar Etkileşimi',
    exam: {
      dateISO: '2027-01-15',
      dateLabel: '15.01.2027',
      dayOfMonth: 15,
      weekdayLabel: 'Cuma',
      time: '15:00',
      examType: 'Dön.Son.S.',
      location: 'Bilişim Bloğu - Bilişim Bloğu 108',
      roomShort: 'Bilişim 108',
      officialInstructor: 'Öğr. Gör. Özlem ÖZÖĞÜT',
    },
    materials: [],
    questions: [],
  },
]

export const chronologicalExams = [...courses].sort((a, b) => {
  const aKey = `${a.exam.dateISO}T${a.exam.time}`
  const bKey = `${b.exam.dateISO}T${b.exam.time}`
  return aKey.localeCompare(bKey)
})

export function getCourseBySlug(slug: string | undefined): Course | undefined {
  return courses.find((c) => c.slug === slug)
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(0)} KB`
  return `${(kb / 1024).toFixed(1)} MB`
}
