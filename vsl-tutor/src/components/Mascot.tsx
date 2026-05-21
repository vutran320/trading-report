import { motion } from 'framer-motion'

interface MascotProps {
  expression?: 'idle' | 'cheer' | 'shrug' | 'wave'
  size?: number
  className?: string
}

// Placeholder mascot — replace with Lottie animation once assets are ready
export function Mascot({ expression = 'idle', size = 120, className = '' }: MascotProps) {
  const emoji = {
    idle:  '🐃',
    cheer: '🎉',
    shrug: '🤷',
    wave:  '👋',
  }[expression]

  return (
    <motion.div
      className={`flex items-center justify-center select-none ${className}`}
      style={{ fontSize: size }}
      animate={expression === 'cheer' ? { scale: [1, 1.2, 1], rotate: [0, -10, 10, 0] } : { scale: 1 }}
      transition={{ duration: 0.5, repeat: expression === 'cheer' ? 2 : 0 }}
      aria-label="Bé Trâu mascot"
    >
      {emoji}
    </motion.div>
  )
}
