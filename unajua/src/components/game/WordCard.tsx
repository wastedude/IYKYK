import { motion, AnimatePresence } from 'framer-motion'

interface WordCardProps {
  word: string
  flash?: 'correct' | 'pass' | null
}

export default function WordCard({ word, flash }: WordCardProps) {
  return (
    <div className="relative flex items-center justify-center w-full min-h-[50vh]">
      <AnimatePresence>
        {flash && (
          <motion.div
            key={flash}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.3 }}
            className={`absolute inset-0 flex items-center justify-center rounded-3xl z-10 ${
              flash === 'correct' ? 'bg-correct/20' : 'bg-pass/20'
            }`}
          >
            <span
              className={`font-display text-9xl ${
                flash === 'correct' ? 'text-correct' : 'text-pass'
              }`}
            >
              {flash === 'correct' ? '✅' : '❌'}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.h1
        key={word}
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.9 }}
        transition={{ duration: 0.25 }}
        className="font-display text-6xl md:text-8xl text-center text-gray-900 dark:text-gray-100 tracking-wide px-4"
      >
        {word}
      </motion.h1>
    </div>
  )
}
