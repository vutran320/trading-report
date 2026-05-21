import { useState, useEffect, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ALL_LESSONS } from '@/data/curriculum'
import { useAudio } from '@/hooks/useAudio'
import { useSettings } from '@/store/settingsStore'
import { saveLessonProgress } from '@/hooks/useProgress'
import { Mascot } from '@/components/Mascot'
import type { VocabWord } from '@/types'

type Phase = 'flashcard' | 'tap-picture' | 'complete'

export function LessonScreen() {
  const { lessonId } = useParams<{ lessonId: string }>()
  const navigate = useNavigate()
  const [settings] = useSettings()
  const { play } = useAudio()

  const lesson = ALL_LESSONS.find(l => l.id === lessonId)
  const [phase, setPhase] = useState<Phase>('flashcard')
  const [wordIndex, setWordIndex] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [mascotExpr, setMascotExpr] = useState<'idle' | 'cheer' | 'shrug'>('idle')

  if (!lesson) return <div className="p-8 text-center">Lesson not found</div>

  const words = lesson.words
  const currentWord = words[wordIndex]

  const playWord = useCallback((word: VocabWord) => {
    const audio = settings.dialect === 'southern' ? word.audioSouthern : word.audioNorthern
    play(audio, settings.dialect)
  }, [settings.dialect, play])

  useEffect(() => {
    if (phase === 'tap-picture') playWord(currentWord)
  }, [wordIndex, phase, playWord, currentWord])

  function handleFlashcardNext() {
    if (wordIndex + 1 < words.length) {
      setWordIndex(i => i + 1)
    } else {
      setWordIndex(0)
      setPhase('tap-picture')
    }
  }

  function handleTapPicture(tapped: VocabWord) {
    if (tapped.id === currentWord.id) {
      setMascotExpr('cheer')
      setCorrect(c => c + 1)
      setTimeout(() => setMascotExpr('idle'), 800)
      if (wordIndex + 1 < words.length) {
        setWordIndex(i => i + 1)
      } else {
        completeLesson()
      }
    } else {
      setMascotExpr('shrug')
      playWord(currentWord)
      setTimeout(() => setMascotExpr('idle'), 600)
    }
  }

  async function completeLesson() {
    const stars = correct >= words.length ? 3 : correct >= words.length * 0.66 ? 2 : 1
    await saveLessonProgress({
      lessonId: lesson!.id,
      stars,
      completedAt: Date.now(),
      lastPlayedAt: Date.now(),
    })
    setPhase('complete')
  }

  // Build 4-option choices for tap-picture
  const choices: VocabWord[] = (() => {
    const others = words.filter(w => w.id !== currentWord.id)
    const shuffled = others.sort(() => Math.random() - 0.5).slice(0, 3)
    return [currentWord, ...shuffled].sort(() => Math.random() - 0.5)
  })()

  return (
    <div className="min-h-screen bg-brand-50 flex flex-col items-center py-6 px-4 gap-4">
      <div className="flex items-center gap-3 self-start w-full">
        <button
          className="text-2xl p-2 rounded-full bg-white shadow"
          onClick={() => navigate(-1)}
          aria-label="Back"
        >
          ←
        </button>
        <h2 className="text-xl font-rounded font-bold text-gray-700">{lesson.title}</h2>
        <div className="ml-auto flex gap-1">
          {words.map((_, i) => (
            <span key={i} className={`w-3 h-3 rounded-full ${i < wordIndex ? 'bg-brand-500' : i === wordIndex ? 'bg-brand-300' : 'bg-gray-200'}`} />
          ))}
        </div>
      </div>

      <Mascot expression={mascotExpr} size={64} />

      <AnimatePresence mode="wait">
        {phase === 'flashcard' && (
          <motion.div
            key={`flash-${wordIndex}`}
            className="flex flex-col items-center gap-4 w-full max-w-sm"
            variants={{
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -30 }
            }}
            initial="initial"
            animate="animate"
            exit="exit"
            onAnimationComplete={(definition) => {
              if (definition === 'animate') {
                playWord(currentWord)
              }
            }}
          >
            <div className="bg-white rounded-4xl shadow-lg p-6 w-full flex flex-col items-center gap-4">
              <img
                src={`/images/${currentWord.imageUrl}`}
                alt={currentWord.english}
                className="w-40 h-40 object-contain"
              />
              <p className="text-4xl font-rounded font-black text-gray-800">{currentWord.vietnamese}</p>
            </div>
            <button
              className="w-full bg-brand-500 text-white font-rounded font-bold py-4 rounded-2xl text-xl hover:bg-brand-600 active:scale-95 transition"
              onClick={handleFlashcardNext}
            >
              {wordIndex + 1 < words.length ? 'Next →' : 'Practice →'}
            </button>
            <button
              className="text-brand-500 font-rounded text-lg"
              onClick={() => playWord(currentWord)}
            >
              🔊 Listen again
            </button>
          </motion.div>
        )}

        {phase === 'tap-picture' && (
          <motion.div
            key={`tap-${wordIndex}`}
            className="flex flex-col items-center gap-6 w-full max-w-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="bg-white rounded-4xl shadow p-4 w-full text-center">
              <p className="text-xl font-rounded text-gray-500 mb-1">Pick the correct word:</p>
              <button className="mt-2 text-2xl" onClick={() => playWord(currentWord)}>🔊</button>
            </div>
            <div className="grid grid-cols-2 gap-3 w-full">
              {choices.map(w => (
                <motion.button
                  key={w.id}
                  className="bg-white rounded-3xl shadow p-3 flex flex-col items-center gap-2"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleTapPicture(w)}
                >
                  <img src={`/images/${w.imageUrl}`} alt={w.english} className="w-20 h-20 object-contain" />
                  <span className="text-sm font-rounded text-gray-600">{w.vietnamese}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {phase === 'complete' && (
          <motion.div
            key="complete"
            className="flex flex-col items-center gap-6 text-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <Mascot expression="cheer" size={100} />
            <h2 className="text-3xl font-rounded font-black text-brand-700">Great job! 🎉</h2>
            <p className="text-gray-500 font-rounded">You learned {words.length} words!</p>
            <button
              className="bg-brand-500 text-white font-rounded font-bold py-4 px-8 rounded-2xl text-xl hover:bg-brand-600 active:scale-95 transition"
              onClick={() => navigate(-1)}
            >
              Back to map
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
