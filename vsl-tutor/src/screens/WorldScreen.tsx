import { motion } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import { CURRICULUM } from '@/data/curriculum'
import { useAllLessonProgress } from '@/hooks/useProgress'
import { StarRating } from '@/components/StarRating'
import type { LessonProgress } from '@/types'

export function WorldScreen() {
  const { worldId } = useParams<{ worldId: string }>()
  const navigate = useNavigate()
  const allProgress: LessonProgress[] = useAllLessonProgress() ?? []

  const world = CURRICULUM.find(w => w.id === worldId)
  if (!world) return <div className="p-8 text-center">World not found</div>

  return (
    <div className="min-h-screen bg-brand-50 flex flex-col items-center py-8 px-4 gap-6">
      <div className="flex items-center gap-3 self-start">
        <button
          className="text-2xl p-2 rounded-full bg-white shadow"
          onClick={() => navigate('/')}
          aria-label="Back"
        >
          ←
        </button>
        <h1 className="text-2xl font-rounded font-black text-gray-800">
          {world.iconEmoji} {world.titleVi}
        </h1>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-md">
        {world.lessons.map((lesson, i) => {
          const progress = allProgress.find(lp => lp.lessonId === lesson.id)
          const prevDone = i === 0 || (allProgress.find(lp => lp.lessonId === world.lessons[i - 1].id)?.stars ?? 0) > 0
          const locked = !prevDone

          return (
            <motion.button
              key={lesson.id}
              className={`rounded-4xl p-5 flex items-center justify-between shadow-md font-rounded font-bold transition ${locked ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-800 hover:shadow-lg'}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileTap={locked ? undefined : { scale: 0.97 }}
              onClick={() => !locked && navigate(`/lesson/${lesson.id}`)}
              disabled={locked}
            >
              <div className="flex flex-col items-start gap-1">
                <span className="text-lg">{lesson.title}</span>
                <span className="text-xs text-gray-400">{lesson.words.length} words</span>
              </div>
              {locked ? (
                <span className="text-2xl">🔒</span>
              ) : (
                <StarRating stars={progress?.stars ?? 0} size="sm" />
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
