import { motion } from 'framer-motion'
import { useAudio } from '@/hooks/useAudio'
import { useSettings } from '@/store/settingsStore'
import type { VocabWord } from '@/types'

interface WordCardProps {
  word: VocabWord
  showEnglish?: boolean
  onClick?: () => void
}

export function WordCard({ word, showEnglish = false, onClick }: WordCardProps) {
  const { play } = useAudio()
  const [settings] = useSettings()

  function handlePlay(e: React.MouseEvent) {
    e.stopPropagation()
    const audio = settings.dialect === 'southern' ? word.audioSouthern : word.audioNorthern
    play(audio, settings.dialect)
  }

  return (
    <motion.div
      className="relative flex flex-col items-center gap-3 rounded-4xl bg-white shadow-lg p-4 cursor-pointer select-none"
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      <img
        src={`/images/${word.imageUrl}`}
        alt={word.english}
        className="w-28 h-28 object-contain rounded-2xl"
        loading="lazy"
      />
      <p className="text-2xl font-rounded font-bold text-gray-800">{word.vietnamese}</p>
      {showEnglish && (
        <p className="text-sm font-rounded text-gray-500">{word.english}</p>
      )}
      <button
        className="absolute top-2 right-2 text-2xl p-1 rounded-full bg-brand-100 hover:bg-brand-200 active:scale-90 transition"
        onClick={handlePlay}
        aria-label={`Play ${word.vietnamese}`}
      >
        🔊
      </button>
    </motion.div>
  )
}
