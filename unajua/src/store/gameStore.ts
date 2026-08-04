import { create } from 'zustand'
import type { GameSettings, GamePhase, Team, RoundResult } from '../types'
import { getShuffledWords } from '../utils/shuffle'
import { getDecksByIds } from '../data/decks'

interface GameState {
  phase: GamePhase
  settings: GameSettings
  teams: Team[]
  currentTeamIndex: number
  currentRound: number
  wordQueue: string[]
  currentWordIndex: number
  correct: string[]
  passed: string[]
  roundResults: RoundResult[]

  setPhase: (phase: GamePhase) => void
  updateSettings: (s: Partial<GameSettings>) => void
  startGame: () => void
  markCorrect: () => void
  markPass: () => void
  endRound: () => void
  nextTeamTurn: () => void
  resetGame: () => void
}

export const useGameStore = create<GameState>((set, get) => ({
  phase: 'home',
  settings: {
    teams: [
      { id: 'team1', name: 'Team Moja', score: 0, roundScores: [] },
      { id: 'team2', name: 'Team Mbili', score: 0, roundScores: [] },
    ],
    selectedDecks: ['slang'],
    roundDurationSeconds: 60,
    totalRounds: 3,
  },
  teams: [],
  currentTeamIndex: 0,
  currentRound: 1,
  wordQueue: [],
  currentWordIndex: 0,
  correct: [],
  passed: [],
  roundResults: [],

  setPhase: (phase) => set({ phase }),

  updateSettings: (s) =>
    set((state) => ({ settings: { ...state.settings, ...s } })),

  startGame: () => {
    const { settings } = get()
    const allWords = getDecksByIds(settings.selectedDecks)
      .flatMap((d) => d.words)
    const wordQueue = getShuffledWords(allWords)
    set({
      teams: settings.teams.map((t) => ({ ...t, score: 0, roundScores: [] })),
      wordQueue,
      currentWordIndex: 0,
      currentTeamIndex: 0,
      currentRound: 1,
      correct: [],
      passed: [],
      roundResults: [],
      phase: 'ready',
    })
  },

  markCorrect: () => {
    const { wordQueue, currentWordIndex, correct } = get()
    const word = wordQueue[currentWordIndex]
    set({
      correct: [...correct, word],
      currentWordIndex: currentWordIndex + 1,
    })
  },

  markPass: () => {
    const { wordQueue, currentWordIndex, passed } = get()
    const word = wordQueue[currentWordIndex]
    set({
      passed: [...passed, word],
      currentWordIndex: currentWordIndex + 1,
    })
  },

  endRound: () => {
    const { teams, currentTeamIndex, correct, passed, roundResults, currentRound, settings } = get()
    const team = teams[currentTeamIndex]
    const score = correct.length
    const result: RoundResult = { teamId: team.id, correct, passed, score }

    const updatedTeams = teams.map((t) =>
      t.id === team.id
        ? { ...t, score: t.score + score, roundScores: [...t.roundScores, score] }
        : t
    )

    const allTeamsPlayedThisRound =
      (currentTeamIndex + 1) % teams.length === 0

    const nextRound = allTeamsPlayedThisRound ? currentRound + 1 : currentRound
    const isGameOver = allTeamsPlayedThisRound && nextRound > settings.totalRounds

    set({
      teams: updatedTeams,
      roundResults: [...roundResults, result],
      correct: [],
      passed: [],
      phase: isGameOver ? 'game-end' : 'round-end',
      currentRound: nextRound,
    })
  },

  nextTeamTurn: () => {
    const { teams, currentTeamIndex } = get()
    set({
      currentTeamIndex: (currentTeamIndex + 1) % teams.length,
      currentWordIndex: 0,
      correct: [],
      passed: [],
      phase: 'ready',
    })
  },

  resetGame: () =>
    set({
      phase: 'home',
      teams: [],
      currentTeamIndex: 0,
      currentRound: 1,
      wordQueue: [],
      currentWordIndex: 0,
      correct: [],
      passed: [],
      roundResults: [],
    }),
}))
