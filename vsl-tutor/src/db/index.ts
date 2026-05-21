import Dexie, { type Table } from 'dexie'
import type { ChildProfile, LessonProgress, WordProgress, Sticker } from '@/types'

export class VslTutorDb extends Dexie {
  profiles!: Table<ChildProfile>
  lessonProgress!: Table<LessonProgress>
  wordProgress!: Table<WordProgress>
  stickers!: Table<Sticker>

  constructor() {
    super('vsl-tutor')
    this.version(1).stores({
      profiles:       '++id, name',
      lessonProgress: 'lessonId, lastPlayedAt',
      wordProgress:   'wordId, nextReviewAt',
      stickers:       'id, unlockedAt',
    })
  }
}

export const db = new VslTutorDb()
