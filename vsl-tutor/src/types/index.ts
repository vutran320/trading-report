// ── Curriculum ───────────────────────────────────────────────────────────────

export type Dialect = 'southern' | 'northern'

export type ToneContour = 'flat' | 'rising' | 'falling' | 'dipping' | 'broken' | 'stopped'

export interface VocabWord {
  id: string
  vietnamese: string          // e.g. "con chó"
  english: string             // e.g. "dog"
  imageUrl: string            // relative to /public/images/
  audioSouthern: string       // relative to /public/audio/southern/
  audioNorthern: string       // relative to /public/audio/northern/
  toneContour: ToneContour
  classifier?: string         // e.g. "con"
}

export interface Lesson {
  id: string
  worldId: string
  order: number               // 1-based within world
  title: string               // Vietnamese lesson title shown on map
  words: VocabWord[]
}

export interface World {
  id: string
  order: number
  titleVi: string
  titleEn: string
  iconEmoji: string
  color: string               // Tailwind bg color class
  lessons: Lesson[]
}

// ── Progress / SRS ────────────────────────────────────────────────────────────

export type ExerciseResult = 'correct' | 'incorrect'

export interface WordProgress {
  wordId: string
  easeFactor: number          // simplified SRS factor (1.0–3.0)
  interval: number            // days until next review
  nextReviewAt: number        // unix ms
  timesCorrect: number
  timesIncorrect: number
  lastSeenAt: number          // unix ms
}

export interface LessonProgress {
  lessonId: string
  stars: number               // 0–3
  completedAt?: number        // unix ms of first completion
  lastPlayedAt: number
}

export interface ChildProfile {
  id: string
  name: string
  avatarId: string
  birthYear: number
  preferredDialect: Dialect
  createdAt: number
}

// ── Stickers ──────────────────────────────────────────────────────────────────

export interface Sticker {
  id: string
  imageUrl: string
  titleVi: string
  unlockedAt?: number         // unix ms; undefined = locked
}

// ── Exercise types ────────────────────────────────────────────────────────────

export type ExerciseType = 'flashcard' | 'tap-picture' | 'memory-match'

export interface ExerciseSession {
  lessonId: string
  exerciseType: ExerciseType
  dialect: Dialect
  wordIds: string[]
}
