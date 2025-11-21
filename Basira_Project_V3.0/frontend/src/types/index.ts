// Location: C:\Dan_WS\Basira_Project_V3.0\frontend/src/types/index.ts

export interface User {
  uid: string
  email: string | null
  displayName: string | null
  photoURL: string | null
  createdAt: Date
  settings?: UserSettings
  stats?: UserStats
}

export interface UserSettings {
  language: 'ar' | 'en'
  reciter: string
  playbackSpeed: number
  theme: 'light' | 'dark'
  notifications: boolean
}

export interface UserStats {
  totalRecordings: number
  averageScore: number
  streakDays: number
  lastActive: Date
}

export interface Surah {
  id: string
  number: number
  name: string
  englishName: string
  englishNameTranslation: string
  numberOfAyahs: number
  revelationType: 'Meccan' | 'Medinan'
}

export interface Ayah {
  number: number
  text: string
  numberInSurah: number
  juz: number
  page: number
  audioURL?: string
}

export interface Lesson {
  id: string
  surahNumber: number
  surahName: string
  surahNameEn: string
  ayahCount: number
  revelationType: 'Meccan' | 'Medinan'
  ayahs: Ayah[]
  createdAt: Date
}

export interface Recording {
  id: string
  userId: string
  lessonId: string
  surahNumber: number
  ayahNumber: number
  audioURL: string
  status: 'processing' | 'completed' | 'failed'
  transcription?: string
  expected?: string
  score?: number
  accuracy?: number
  mistakes?: Mistake[]
  feedback?: Feedback
  duration: number
  createdAt: Date
  processedAt?: Date
}

export interface Mistake {
  type: 'missing' | 'extra' | 'wrong'
  word: string
  position: number
  correction: string
}

export interface Feedback {
  overall: string
  strengths: string[]
  improvements: string[]
  nextSteps: string
}

export interface Progress {
  id: string
  userId: string
  lessonId: string
  surahNumber: number
  completed: boolean
  lastScore: number
  highScore: number
  attempts: number
  history: ProgressHistory[]
  createdAt: Date
  updatedAt: Date
}

export interface ProgressHistory {
  recordingId: string
  score: number
  date: Date
}