export type MaterialType = 'pdf' | 'video' | 'doc' | 'image' | 'other'

export interface StudyMaterial {
  id: string
  title: string
  originalFileName: string
  url: string
  type: MaterialType
  sizeBytes: number
  category?: string
}

export interface QuizQuestion {
  id: number
  points: number
  question: string
  options: [string, string, string, string, string]
  correctIndex: number
}

export interface ExamInfo {
  dateISO: string // YYYY-MM-DD
  dateLabel: string // DD.MM.YYYY
  dayOfMonth: number
  weekdayLabel: string
  time: string // HH:MM
  examType: string
  location: string
  roomShort: string
  officialInstructor: string
}

export interface Course {
  slug: string
  navLabel: string
  code: string
  fullName: string
  exam: ExamInfo
  materials: StudyMaterial[]
  questions: QuizQuestion[]
}
