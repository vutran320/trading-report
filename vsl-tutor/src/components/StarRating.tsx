import { motion } from 'framer-motion'

interface StarRatingProps {
  stars: number  // 0–3
  size?: 'sm' | 'md' | 'lg'
}

const SIZES = { sm: 'text-xl', md: 'text-3xl', lg: 'text-5xl' }

export function StarRating({ stars, size = 'md' }: StarRatingProps) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${stars} out of 3 stars`}>
      {[1, 2, 3].map(i => (
        <motion.span
          key={i}
          className={SIZES[size]}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: i * 0.15, type: 'spring', stiffness: 300 }}
        >
          {i <= stars ? '⭐' : '☆'}
        </motion.span>
      ))}
    </div>
  )
}
