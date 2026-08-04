import { useState } from 'react'
import { useGameStore } from '../../store/gameStore'
import Button from '../ui/Button'

export default function SetupScreen() {
  const settings = useGameStore((s) => s.settings)
  const updateSettings = useGameStore((s) => s.updateSettings)
  const setPhase = useGameStore((s) => s.setPhase)

  const [teamNames, setTeamNames] = useState(
    settings.teams.map((t) => t.name)
  )

  const addTeam = () => {
    if (teamNames.length >= 4) return
    setTeamNames([...teamNames, `Team ${['Moja', 'Mbili', 'Tatu', 'Nne'][teamNames.length]}`])
  }

  const removeTeam = (index: number) => {
    if (teamNames.length <= 2) return
    const updated = teamNames.filter((_, i) => i !== index)
    setTeamNames(updated)
  }

  const updateTeamName = (index: number, name: string) => {
    const updated = [...teamNames]
    updated[index] = name
    setTeamNames(updated)
  }

  const handleContinue = () => {
    const teams = teamNames.map((name, i) => ({
      id: `team${i + 1}`,
      name,
      score: 0,
      roundScores: [] as number[],
    }))
    updateSettings({ teams })
    setPhase('category')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-bg-light dark:bg-bg-dark">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="font-display text-5xl text-gray-900 dark:text-gray-100">SETUP</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Configure your game</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-body font-semibold text-lg text-gray-900 dark:text-gray-100">Teams</h3>
            {teamNames.length < 4 && (
              <button
                onClick={addTeam}
                className="text-accent hover:text-accent-dark font-medium text-sm"
              >
                + Add Team
              </button>
            )}
          </div>
          <div className="space-y-3">
            {teamNames.map((name, index) => (
              <div key={index} className="flex items-center gap-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => updateTeamName(index, e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-gray-900 dark:text-gray-100 font-body focus:outline-none focus:ring-2 focus:ring-accent"
                />
                {teamNames.length > 2 && (
                  <button
                    onClick={() => removeTeam(index)}
                    className="p-3 rounded-xl bg-pass/10 text-pass hover:bg-pass/20 transition-colors"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-body font-semibold text-lg text-gray-900 dark:text-gray-100">Round Duration</h3>
          <div className="flex gap-3">
            {[30, 60, 90].map((duration) => (
              <button
                key={duration}
                onClick={() => updateSettings({ roundDurationSeconds: duration })}
                className={`flex-1 py-3 rounded-xl font-body font-semibold transition-all ${
                  settings.roundDurationSeconds === duration
                    ? 'bg-accent text-white'
                    : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-gray-700 dark:text-gray-300'
                }`}
              >
                {duration}s
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-body font-semibold text-lg text-gray-900 dark:text-gray-100">Total Rounds</h3>
          <div className="flex gap-3">
            {[2, 3, 5].map((rounds) => (
              <button
                key={rounds}
                onClick={() => updateSettings({ totalRounds: rounds })}
                className={`flex-1 py-3 rounded-xl font-body font-semibold transition-all ${
                  settings.totalRounds === rounds
                    ? 'bg-accent text-white'
                    : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-gray-700 dark:text-gray-300'
                }`}
              >
                {rounds}
              </button>
            ))}
          </div>
        </div>

        <Button size="lg" className="w-full" onClick={handleContinue}>
          ENDELEA
        </Button>
      </div>
    </div>
  )
}
