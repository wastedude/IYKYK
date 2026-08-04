import { useGameStore } from './store/gameStore'
import { useTheme } from './hooks/useTheme'
import HomeScreen from './components/screens/HomeScreen'
import SetupScreen from './components/screens/SetupScreen'
import CategoryScreen from './components/screens/CategoryScreen'
import ReadyScreen from './components/screens/ReadyScreen'
import GameScreen from './components/screens/GameScreen'
import RoundEndScreen from './components/screens/RoundEndScreen'
import GameEndScreen from './components/screens/GameEndScreen'

export default function App() {
  const phase = useGameStore((s) => s.phase)
  useTheme()

  const screens = {
    home: <HomeScreen />,
    setup: <SetupScreen />,
    category: <CategoryScreen />,
    ready: <ReadyScreen />,
    playing: <GameScreen />,
    'round-end': <RoundEndScreen />,
    'game-end': <GameEndScreen />,
  }

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark text-gray-900 dark:text-gray-100 font-body transition-colors duration-200">
      {screens[phase]}
    </div>
  )
}
