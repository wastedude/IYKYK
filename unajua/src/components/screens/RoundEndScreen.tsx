import { useGameStore } from '../../store/gameStore'
import Button from '../ui/Button'

export default function RoundEndScreen() {
  const teams = useGameStore((s) => s.teams)
  const currentTeamIndex = useGameStore((s) => s.currentTeamIndex)
  const roundResults = useGameStore((s) => s.roundResults)
  const currentRound = useGameStore((s) => s.currentRound)
  const settings = useGameStore((s) => s.settings)
  const nextTeamTurn = useGameStore((s) => s.nextTeamTurn)
  const setPhase = useGameStore((s) => s.setPhase)

  const currentTeam = teams[currentTeamIndex]
  const lastResult = roundResults[roundResults.length - 1]

  const isGameOver = currentRound > settings.totalRounds

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-bg-light dark:bg-bg-dark">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h2 className="font-display text-5xl text-gray-900 dark:text-gray-100">ROUND OVER</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
            {currentTeam?.name} got <span className="font-bold text-accent">{lastResult?.score}</span> right!
          </p>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 border border-border-light dark:border-border-dark space-y-4">
          <div>
            <h3 className="font-body font-semibold text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Correct Words
            </h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {lastResult?.correct.length > 0 ? (
                lastResult.correct.map((word, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-lg bg-correct/10 text-correct text-sm font-medium"
                  >
                    {word}
                  </span>
                ))
              ) : (
                <p className="text-gray-500 text-sm">None</p>
              )}
            </div>
          </div>
          <div>
            <h3 className="font-body font-semibold text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Passed Words
            </h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {lastResult?.passed.length > 0 ? (
                lastResult.passed.map((word, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-lg bg-pass/10 text-pass text-sm font-medium"
                  >
                    {word}
                  </span>
                ))
              ) : (
                <p className="text-gray-500 text-sm">None</p>
              )}
            </div>
          </div>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 border border-border-light dark:border-border-dark">
          <h3 className="font-body font-semibold text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
            Running Totals
          </h3>
          <div className="space-y-2">
            {teams.map((team) => (
              <div key={team.id} className="flex items-center justify-between">
                <span className="font-body text-gray-900 dark:text-gray-100">{team.name}</span>
                <span className="font-display text-2xl text-accent">{team.score}</span>
              </div>
            ))}
          </div>
        </div>

        <Button
          size="lg"
          className="w-full"
          onClick={() => {
            if (isGameOver) {
              setPhase('game-end')
            } else {
              nextTeamTurn()
            }
          }}
        >
          {isGameOver ? 'FINAL RESULTS' : 'NEXT TEAM'}
        </Button>
      </div>
    </div>
  )
}
