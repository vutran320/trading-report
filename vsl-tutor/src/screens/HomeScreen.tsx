import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { CURRICULUM } from '@/data/curriculum'
import { useAllLessonProgress } from '@/hooks/useProgress'
import { Mascot } from '@/components/Mascot'
import type { LessonProgress } from '@/types'

export function HomeScreen() {
  const navigate = useNavigate()
  const allProgress: LessonProgress[] = useAllLessonProgress() ?? []

  function starsForWorld(worldId: string) {
    const world = CURRICULUM.find(w => w.id === worldId)!
    return world.lessons.reduce((sum, l) => {
      const p = allProgress.find(lp => lp.lessonId === l.id)
      return sum + (p?.stars ?? 0)
    }, 0)
  }

  return (
    <div className="min-h-screen bg-brand-50 flex flex-col items-center py-8 px-4 gap-6">
      <Mascot expression="wave" size={80} />
      <h1 className="text-3xl font-rounded font-black text-brand-700">
        Learn Vietnamese!
      </h1>

      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        {CURRICULUM.map((world, i) => {
          const stars = starsForWorld(world.id)
          const maxStars = world.lessons.length * 3
          return (
            <motion.button
              key={world.id}
              className={`${world.color} rounded-4xl p-5 flex flex-col items-center gap-2 shadow-md text-white font-rounded font-bold`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/world/${world.id}`)}
            >
              <span className="text-4xl">{world.iconEmoji}</span>
              <span className="text-base">{world.titleVi}</span>
              <span className="text-xs opacity-80">{world.titleEn}</span>
              <span className="text-xs">⭐ {stars}/{maxStars}</span>
            </motion.button>
          )
        })}
      </div>

      <button
        className="mt-4 text-sm text-gray-400 font-rounded underline"
        onClick={() => navigate('/settings')}
      >
        Settings
      </button>
    </div>
  )
}
