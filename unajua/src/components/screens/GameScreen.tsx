import { useState, useEffect, useCallback } from 'react'
import { useGameStore } from '../../store/gameStore'
import { useTimer } from '../../hooks/useTimer'
import { useTilt } from '../../hooks/useTilt'
import WordCard from '../game/WordCard'
import Timer from '../game/Timer'
import ScoreBoard from '../game/ScoreBoard'
import TiltOverlay from '../game/TiltOverlay'
import Button from '../ui/Button'

export default function GameScreen() {
  const teams = useGameStore((s) => s.teams)
  const currentTeamIndex = useGameStore((s) => s.currentTeamIndex)
  const settings = useGameStore((s) => s.settings)
  const wordQueue = useGameStore((s) => s.wordQueue)
  const currentWordIndex = useGameStore((s) => s.currentWordIndex)
  const markCorrect = useGameStore((s) => s.markCorrect)
  const markPass = useGameStore((s) => s.markPass)
  const endRound = useGameStore((s) => s.endRound)
  const setPhase = useGameStore((s) => s.setPhase)

  const [flash, setFlash] = useState<'correct' | 'pass' | null>(null)

  const handleExpire = useCallback(() => {
    endRound()
    setPhase('round-end')
  }, [endRound, setPhase])

  const { timeLeft, start } = useTimer(
    settings.roundDurationSeconds,
    handleExpire
  )

  useEffect(() => {
    start()
  }, [start])

  const handleCorrect = useCallback(() => {
    if (currentWordIndex >= wordQueue.length) return
    setFlash('correct')
    markCorrect()
    setTimeout(() => setFlash(null), 400)
  }, [currentWordIndex, wordQueue.length, markCorrect])

  const handlePass = useCallback(() => {
    if (currentWordIndex >= wordQueue.length) return
    setFlash('pass')
    markPass()
    setTimeout(() => setFlash(null), 400)
  }, [currentWordIndex, wordQueue.length, markPass])

  useTilt({ onCorrect: handleCorrect, onPass: handlePass })

  const currentWord = wordQueue[currentWordIndex]

  return (
    <div className="min-h-screen flex flex-col bg-bg-light dark:bg-bg-dark">
      <div className="px-4 pt-4 pb-2 space-y-3">
        <Timer timeLeft={timeLeft} durationSeconds={settings.roundDurationSeconds} />
        <ScoreBoard teams={teams} currentTeamIndex={currentTeamIndex} />
      </div>

      <div className="flex-1 flex items-center justify-center px-4">
        {currentWord ? (
          <WordCard word={currentWord} flash={flash} />
        ) : (
          <WordCard word="No more words!" flash={null} />
        )}
      </div>

      <div className="px-6 pb-8 pt-4">
        <div className="flex gap-4 max-w-md mx-auto">
          <Button
            size="lg"
            className="flex-1 bg-pass hover:bg-red-600 text-white"
            onClick={handlePass}
            disabled={currentWordIndex >= wordQueue.length}
          >
            ❌ PASS
          </Button>
          <Button
            size="lg"
            className="flex-1 bg-correct hover:bg-green-600 text-white"
            onClick={handleCorrect}
            disabled={currentWordIndex >= wordQueue.length}
          >
            ✅ CORRECT
          </Button>
        </div>
      </div>

      <TiltOverlay show={!!flash} type={flash || 'correct'} />
    </div>
  )
}
