import { motion, AnimatePresence } from 'framer-motion'

interface TiltOverlayProps {
  show: boolean
  type: 'correct' | 'pass'
}

export default function TiltOverlay({ show, type }: TiltOverlayProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key={type}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className={`fixed inset-0 z-50 flex items-center justify-center ${
            type === 'correct' ? 'bg-correct/30' : 'bg-pass/30'
          }`}
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className={`text-9xl font-display ${
              type === 'correct' ? 'text-correct' : 'text-pass'
            }`}
          >
            {type === 'correct' ? '✅' : '❌'}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
