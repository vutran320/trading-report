import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ParentGateProps {
  onPass: () => void
  onCancel: () => void
}

// Simple math challenge gate per Apple HIG + COPPA best practices
export function ParentGate({ onPass, onCancel }: ParentGateProps) {
  const [a] = useState(() => Math.floor(Math.random() * 9) + 1)
  const [b] = useState(() => Math.floor(Math.random() * 9) + 1)
  const [input, setInput] = useState('')
  const [error, setError] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (parseInt(input, 10) === a + b) {
      onPass()
    } else {
      setError(true)
      setInput('')
      setTimeout(() => setError(false), 1000)
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-white rounded-4xl p-8 mx-4 max-w-sm w-full shadow-2xl"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <h2 className="text-xl font-rounded font-bold text-gray-800 mb-2">
            Parent Check
          </h2>
          <p className="text-gray-500 font-rounded mb-6 text-sm">
            Please solve this math problem to continue.
          </p>
          <p className="text-4xl font-bold text-center mb-6 font-rounded">
            {a} + {b} = ?
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="number"
              value={input}
              onChange={e => setInput(e.target.value)}
              className={`text-center text-2xl font-rounded rounded-2xl border-2 p-3 outline-none transition ${error ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-brand-500'}`}
              autoFocus
              placeholder="?"
            />
            <button
              type="submit"
              className="bg-brand-500 text-white font-rounded font-bold py-3 rounded-2xl text-lg hover:bg-brand-600 active:scale-95 transition"
            >
              Continue
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="text-gray-400 font-rounded text-sm hover:text-gray-600 transition"
            >
              Cancel
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
