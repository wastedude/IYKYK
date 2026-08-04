export type DeckId = 'slang' | 'nairobi' | 'celebrities' | 'food' | 'tembea-kenya'

export interface Deck {
  id: DeckId
  name: string
  emoji: string
  description: string
  words: string[]
}

export interface Team {
  id: string
  name: string
  score: number
  roundScores: number[]
}

export interface GameSettings {
  teams: Team[]
  selectedDecks: DeckId[]
  roundDurationSeconds: number
  totalRounds: number
}

export type GamePhase =
  | 'home'
  | 'setup'
  | 'category'
  | 'ready'
  | 'playing'
  | 'round-end'
  | 'game-end'

export interface RoundResult {
  teamId: string
  correct: string[]
  passed: string[]
  score: number
}
