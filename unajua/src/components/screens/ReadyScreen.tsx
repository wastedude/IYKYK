import { useGameStore } from '../../store/gameStore'
import Button from '../ui/Button'

export default function ReadyScreen() {
  const teams = useGameStore((s) => s.teams)
  const currentTeamIndex = useGameStore((s) => s.currentTeamIndex)
  const setPhase = useGameStore((s) => s.setPhase)
  const startGame = useGameStore((s) => s.startGame)

  const currentTeam = teams[currentTeamIndex]

  const handleStart = () => {
    startGame()
    setPhase('playing')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-bg-light dark:bg-bg-dark">
      <div className="text-center space-y-8 max-w-md">
        <div className="text-6xl">📱</div>
        <h2 className="font-display text-5xl text-gray-900 dark:text-gray-100">
          READY?
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          <span className="font-bold text-accent">{currentTeam?.name}</span>'s turn
        </p>
        <p className="text-base text-gray-600 dark:text-gray-400">
          Place your phone on your forehead, screen facing your team
        </p>
        <Button size="lg" className="w-full" onClick={handleStart}>
          ANZA!
        </Button>
      </div>
    </div>
  )
}
