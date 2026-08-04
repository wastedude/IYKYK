import { useGameStore } from '../../store/gameStore'
import { ALL_DECKS } from '../../data/decks'
import Button from '../ui/Button'
import Card from '../ui/Card'

export default function CategoryScreen() {
  const selectedDecks = useGameStore((s) => s.settings.selectedDecks)
  const updateSettings = useGameStore((s) => s.updateSettings)
  const setPhase = useGameStore((s) => s.setPhase)

  const toggleDeck = (id: string) => {
    const updated = selectedDecks.includes(id as any)
      ? selectedDecks.filter((d) => d !== id)
      : [...selectedDecks, id as any]
    updateSettings({ selectedDecks: updated })
  }

  const canPlay = selectedDecks.length > 0

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-bg-light dark:bg-bg-dark">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center">
          <h2 className="font-display text-5xl text-gray-900 dark:text-gray-100">CHOOSE CATEGORIES</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Select at least one category</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ALL_DECKS.map((deck) => {
            const isSelected = selectedDecks.includes(deck.id)
            return (
              <Card
                key={deck.id}
                selected={isSelected}
                onClick={() => toggleDeck(deck.id)}
              >
                <div className="text-4xl mb-2">{deck.emoji}</div>
                <h3 className="font-body font-bold text-lg text-gray-900 dark:text-gray-100">{deck.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{deck.description}</p>
              </Card>
            )
          })}
        </div>

        <Button
          size="lg"
          className="w-full"
          disabled={!canPlay}
          onClick={() => setPhase('ready')}
        >
          CHEZA
        </Button>
      </div>
    </div>
  )
}
