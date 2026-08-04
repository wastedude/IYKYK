import { slangDeck } from './slang'
import { nairobiDeck } from './nairobi'
import { celebritiesDeck } from './celebrities'
import { foodDeck } from './food'
import { tembeaKenyaDeck } from './tembea-kenya'
import type { Deck, DeckId } from '../../types'

export const ALL_DECKS: Deck[] = [
  slangDeck,
  nairobiDeck,
  celebritiesDeck,
  foodDeck,
  tembeaKenyaDeck,
]

export const getDecksByIds = (ids: DeckId[]): Deck[] =>
  ALL_DECKS.filter((d) => ids.includes(d.id))
