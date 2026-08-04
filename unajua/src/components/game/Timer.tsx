interface TimerProps {
  timeLeft: number
  durationSeconds: number
}

export default function Timer({ timeLeft, durationSeconds }: TimerProps) {
  const progress = timeLeft / durationSeconds
  const isLow = timeLeft <= 10
  const isMedium = timeLeft <= 20 && timeLeft > 10

  return (
    <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-1000 ease-linear ${
          isLow
            ? 'bg-pass'
            : isMedium
            ? 'bg-yellow-500'
            : 'bg-accent'
        }`}
        style={{ width: `${Math.max(0, progress * 100)}%` }}
      />
    </div>
  )
}
