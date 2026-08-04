import type { Team } from '../../types'

interface ScoreBoardProps {
  teams: Team[]
  currentTeamIndex: number
}

export default function ScoreBoard({ teams, currentTeamIndex }: ScoreBoardProps) {
  return (
    <div className="flex items-center justify-center gap-4 flex-wrap">
      {teams.map((team, index) => (
        <div
          key={team.id}
          className={`px-4 py-2 rounded-xl border-2 transition-all duration-200 ${
            index === currentTeamIndex
              ? 'border-accent bg-accent/10 scale-105'
              : 'border-border-light dark:border-border-dark opacity-70'
          }`}
        >
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{team.name}</p>
          <p className="text-2xl font-bold font-display text-gray-900 dark:text-gray-100">{team.score}</p>
        </div>
      ))}
    </div>
  )
}
