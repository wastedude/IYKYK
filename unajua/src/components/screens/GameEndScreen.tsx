import { useEffect, useMemo } from 'react'
import confetti from 'canvas-confetti'
import { useGameStore } from '../../store/gameStore'
import Button from '../ui/Button'

export default function GameEndScreen() {
  const teams = useGameStore((s) => s.teams)
  const resetGame = useGameStore((s) => s.resetGame)
  const setPhase = useGameStore((s) => s.setPhase)

  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#006600', '#BB0000', '#000000', '#FFFFFF', '#1DB954'],
    })
  }, [])

  const sortedTeams = useMemo(
    () => [...teams].sort((a, b) => b.score - a.score),
    [teams]
  )

  const winner = sortedTeams[0]
  const isTie = sortedTeams.length > 1 && sortedTeams[0].score === sortedTeams[1].score

  const shareText = `🇰🇪 IYKYK Game Results!\n${sortedTeams
    .map((t, i) => `${i + 1}. ${t.name}: ${t.score} pts`)
    .join('\n')}\n\nPlay at: https://iykyk.app`

  const handleShare = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank')
  }

  const handlePlayAgain = () => {
    resetGame()
    setPhase('setup')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-bg-light dark:bg-bg-dark">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="font-display text-6xl text-accent mb-2">
            {isTie ? 'TIE!' : 'GAME OVER'}
          </h2>
          {!isTie && (
            <p className="text-xl text-gray-600 dark:text-gray-400">
              <span className="font-bold text-accent">{winner?.name}</span> wins!
            </p>
          )}
        </div>

        <div className="space-y-3">
          {sortedTeams.map((team, index) => (
            <div
              key={team.id}
              className={`flex items-center justify-between p-4 rounded-2xl border-2 ${
                index === 0 && !isTie
                  ? 'border-accent bg-accent/10'
                  : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-display text-3xl text-gray-400">#{index + 1}</span>
                <span className="font-body font-semibold text-gray-900 dark:text-gray-100">
                  {team.name}
                </span>
              </div>
              <span className="font-display text-3xl text-accent">{team.score}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <Button size="lg" className="w-full" onClick={handleShare}>
            SHARE ON WHATSAPP
          </Button>
          <Button size="lg" variant="secondary" className="w-full" onClick={handlePlayAgain}>
            CHEZA TENA
          </Button>
        </div>
      </div>
    </div>
  )
}
