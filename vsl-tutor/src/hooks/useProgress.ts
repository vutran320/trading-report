import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db'
import type { LessonProgress, WordProgress } from '@/types'

export function useLessonProgress(lessonId: string) {
  return useLiveQuery(() => db.lessonProgress.get(lessonId), [lessonId])
}

export function useAllLessonProgress() {
  return useLiveQuery(() => db.lessonProgress.toArray(), [])
}

export async function saveLessonProgress(progress: LessonProgress) {
  await db.lessonProgress.put(progress)
}

export async function saveWordProgress(progress: WordProgress) {
  await db.wordProgress.put(progress)
}

// Simplified SRS: compute next interval based on result
export function nextInterval(current: WordProgress, correct: boolean): WordProgress {
  const now = Date.now()
  const newEase = correct
    ? Math.min(current.easeFactor * 1.2, 3.0)
    : Math.max(current.easeFactor * 0.8, 1.0)
  const newInterval = correct
    ? Math.min(Math.round(current.interval * newEase), 30)
    : 1
  return {
    ...current,
    easeFactor: newEase,
    interval: newInterval,
    nextReviewAt: now + newInterval * 24 * 60 * 60 * 1000,
    timesCorrect: correct ? current.timesCorrect + 1 : current.timesCorrect,
    timesIncorrect: correct ? current.timesIncorrect : current.timesIncorrect + 1,
    lastSeenAt: now,
  }
}
