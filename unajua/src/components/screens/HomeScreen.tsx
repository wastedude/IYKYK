import { useGameStore } from '../../store/gameStore'
import ThemeToggle from '../ui/ThemeToggle'
import Button from '../ui/Button'

export default function HomeScreen() {
  const setPhase = useGameStore((s) => s.setPhase)

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 bg-bg-light dark:bg-bg-dark">
      <ThemeToggle />
      <div className="text-center space-y-6">
        <h1 className="font-display text-7xl md:text-9xl text-accent tracking-wider">
          IYKYK
        </h1>
        <p className="font-body text-xl md:text-2xl text-gray-600 dark:text-gray-400 italic">
          The Kenyan party game
        </p>
        <div className="pt-8">
          <Button size="lg" onClick={() => setPhase('setup')}>
            CHEZA SASA
          </Button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-black via-red-600 to-green-600 opacity-80" />
    </div>
  )
}
