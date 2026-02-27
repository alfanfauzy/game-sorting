import { useState, useCallback } from 'react';
import { GameState } from '@/types';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { StartScreen } from '@/components/StartScreen';
import { ProgressiveGame } from '@/components/ProgressiveGame';
import { RetroStyles } from '@/components/RetroStyles';

function App() {
  const [gameState, setGameState] = useState<GameState>('menu');
  const { isLoaded } = useLocalStorage();

  // Start the game
  const handleStart = useCallback(() => {
    setGameState('playing');
  }, []);

  // Back to menu
  const handleBack = useCallback(() => {
    setGameState('menu');
  }, []);

  // Show loading state
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-light-sky flex items-center justify-center">
        <RetroStyles />
        <div className="retro-panel p-8 rounded-lg text-center">
          <div className="font-pixel text-white text-lg animate-retro-blink text-white-contrast">
            LOADING...
          </div>
          <div className="font-retro text-dark text-2xl mt-4">
            🎯 PLEASE WAIT
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-sky">
      {/* Inject Retro Styles */}
      <RetroStyles />
      
      {/* Main content */}
      <div className="relative z-10">
        {gameState === 'menu' && (
          <StartScreen onStart={handleStart} />
        )}
        
        {gameState === 'playing' && (
          <ProgressiveGame onBack={handleBack} />
        )}
      </div>
    </div>
  );
}

export default App;
