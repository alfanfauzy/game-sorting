import React, { useState, useEffect, useCallback } from 'react';
import { GameItem } from '@/types';
import { useAudio } from '@/hooks/useAudio';
import { Card } from './Card';
import { ConfettiEffect } from './ConfettiEffect';

type SortDirection = 'asc' | 'desc';

interface LevelConfig {
  cardCount: number;
  category: string;
  direction: SortDirection;
}

// Generate numbers level
const generateNumbersLevel = (level: number, count: number): GameItem[] => {
  const items: GameItem[] = [];
  const start = Math.max(1, ((level - 1) % 10) * 2 + 1);
  
  for (let i = 0; i < count; i++) {
    const num = start + i;
    items.push({
      id: `num-${i}`,
      value: num.toString(),
      display: num.toString(),
      sortValue: num,
    });
  }
  return items.sort(() => Math.random() - 0.5);
};

// Generate alphabet level
const generateAlphabetLevel = (level: number, count: number): GameItem[] => {
  const items: GameItem[] = [];
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const start = Math.min(((level - 1) % 10), 20);
  
  for (let i = 0; i < count; i++) {
    const char = alphabet[start + i];
    items.push({
      id: `alpha-${i}`,
      value: char,
      display: char,
      sortValue: start + i,
    });
  }
  return items.sort(() => Math.random() - 0.5);
};

// Generate animals by size
const generateAnimalsLevel = (count: number): GameItem[] => {
  const animals = [
    { display: '🐜', name: 'Ant', size: 1 },
    { display: '🐭', name: 'Mouse', size: 2 },
    { display: '🐱', name: 'Cat', size: 3 },
    { display: '🐕', name: 'Dog', size: 4 },
    { display: '🐷', name: 'Pig', size: 5 },
    { display: '🐑', name: 'Sheep', size: 6 },
    { display: '🐄', name: 'Cow', size: 7 },
    { display: '🐎', name: 'Horse', size: 8 },
    { display: '🦒', name: 'Giraffe', size: 9 },
    { display: '🐘', name: 'Elephant', size: 10 },
    { display: '🦕', name: 'Dino', size: 11 },
    { display: '🐋', name: 'Whale', size: 12 },
  ];
  
  const selected = animals.slice(0, count);
  return selected.map((a, i) => ({
    id: `animal-${i}`,
    value: a.name,
    display: a.display,
    sortValue: a.size,
  })).sort(() => Math.random() - 0.5);
};

// Generate shapes by sides
const generateShapesLevel = (count: number): GameItem[] => {
  const shapes = [
    { display: '⭕', name: 'Circle', sides: 0 },
    { display: '📐', name: 'Triangle', sides: 3 },
    { display: '🟦', name: 'Square', sides: 4 },
    { display: '⬠', name: 'Pentagon', sides: 5 },
    { display: '⬡', name: 'Hexagon', sides: 6 },
    { display: '⬢', name: 'Heptagon', sides: 7 },
    { display: '⯃', name: 'Octagon', sides: 8 },
    { display: '⭐', name: 'Star', sides: 10 },
  ];
  
  const selected = shapes.slice(0, count);
  return selected.map((s, i) => ({
    id: `shape-${i}`,
    value: s.name,
    display: s.display,
    sortValue: s.sides,
  })).sort(() => Math.random() - 0.5);
};

// Generate colors by spectrum
const generateColorsLevel = (count: number): GameItem[] => {
  const colors = [
    { display: '🔴', name: 'Red', hue: 0, color: '#ff4757' },
    { display: '🟠', name: 'Orange', hue: 30, color: '#ffa502' },
    { display: '🟡', name: 'Yellow', hue: 60, color: '#ffd700' },
    { display: '🟢', name: 'Green', hue: 120, color: '#2ed573' },
    { display: '🔵', name: 'Blue', hue: 240, color: '#1e90ff' },
    { display: '🟣', name: 'Purple', hue: 270, color: '#a855f7' },
    { display: '🩷', name: 'Pink', hue: 300, color: '#ff6b9d' },
  ];
  
  const selected = colors.slice(0, count);
  return selected.map((c, i) => ({
    id: `color-${i}`,
    value: c.name,
    display: c.display,
    sortValue: c.hue,
    color: c.color,
  })).sort(() => Math.random() - 0.5);
};

interface ProgressiveGameProps {
  onBack: () => void;
}

export const ProgressiveGame: React.FC<ProgressiveGameProps> = ({ onBack }) => {
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [slots, setSlots] = useState<(GameItem | null)[]>([]);
  const [sourceItems, setSourceItems] = useState<GameItem[]>([]);
  const [isLevelComplete, setIsLevelComplete] = useState(false);
  const [isWrong, setIsWrong] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const [levelConfig, setLevelConfig] = useState<LevelConfig>({ cardCount: 2, category: 'numbers', direction: 'asc' });

  const { initAudio, playPickup, playDrop, playCorrect, playWrong, playWin, playLevelStart } = useAudio();

  // Calculate difficulty based on level
  const getLevelConfig = (lvl: number): LevelConfig => {
    const cardCount = Math.min(2 + Math.floor((lvl - 1) / 2), 8);
    const categories = ['numbers', 'alphabet', 'animals', 'shapes', 'colors'];
    const category = categories[(lvl - 1) % categories.length];
    
    // Alternate direction every 2 levels within each category
    // For colors, always use asc (rainbow order)
    let direction: SortDirection = 'asc';
    if (category !== 'colors') {
      const levelInCategory = Math.floor((lvl - 1) / 5) % 2;
      direction = levelInCategory === 0 ? 'asc' : 'desc';
    }
    
    return { cardCount, category, direction };
  };

  // Initialize level
  const initLevel = useCallback((lvl: number) => {
    const config = getLevelConfig(lvl);
    setLevelConfig(config);
    
    let items: GameItem[] = [];

    switch (config.category) {
      case 'numbers':
        items = generateNumbersLevel(lvl, config.cardCount);
        break;
      case 'alphabet':
        items = generateAlphabetLevel(lvl, config.cardCount);
        break;
      case 'animals':
        items = generateAnimalsLevel(config.cardCount);
        break;
      case 'shapes':
        items = generateShapesLevel(config.cardCount);
        break;
      case 'colors':
        items = generateColorsLevel(config.cardCount);
        break;
    }

    setSourceItems(items);
    setSlots(new Array(config.cardCount).fill(null));
    setIsLevelComplete(false);
    setIsWrong(false);
    
    setTimeout(() => playLevelStart(), 300);
  }, [playLevelStart]);

  // Initialize first level
  useEffect(() => {
    initLevel(1);
  }, [initLevel]);

  // Auto-fill: Click card → fills next empty slot
  const handleCardClick = useCallback((item: GameItem, index: number) => {
    initAudio();
    playPickup();

    const emptySlotIndex = slots.findIndex(slot => slot === null);
    
    if (emptySlotIndex === -1) return;

    setSlots(prev => {
      const newSlots = [...prev];
      newSlots[emptySlotIndex] = item;
      return newSlots;
    });

    setSourceItems(prev => prev.filter((_, i) => i !== index));
    playDrop();
  }, [slots, initAudio, playPickup, playDrop]);

  // Remove card from slot
  const handleSlotCardClick = useCallback((slotIndex: number) => {
    const item = slots[slotIndex];
    if (!item) return;

    initAudio();
    setSourceItems(prev => [...prev, item]);
    
    setSlots(prev => {
      const newSlots = [...prev];
      newSlots[slotIndex] = null;
      return newSlots;
    });
    
    playDrop();
  }, [slots, initAudio, playDrop]);

  // Check answer - FIXED: respect the direction
  const handleCheck = useCallback(() => {
    if (slots.some(slot => slot === null)) return;

    // Sort based on the direction for this level
    const sorted = [...slots].sort((a, b) => {
      const valA = a?.sortValue || 0;
      const valB = b?.sortValue || 0;
      return levelConfig.direction === 'asc' ? valA - valB : valB - valA;
    });
    
    // Check if user's arrangement matches the correctly sorted order
    const isCorrect = slots.every((slot, i) => slot?.id === sorted[i]?.id);

    if (isCorrect) {
      playCorrect();
      setScore(prev => prev + 100 + (level * 10));
      setIsLevelComplete(true);
      playWin();
    } else {
      playWrong();
      setIsWrong(true);
      setTimeout(() => setIsWrong(false), 1500);
    }
  }, [slots, level, levelConfig.direction, playCorrect, playWrong, playWin]);

  // Next level
  const handleNextLevel = useCallback(() => {
    const nextLevel = level + 1;
    if (nextLevel > 50) {
      setGameComplete(true);
    } else {
      setLevel(nextLevel);
      initLevel(nextLevel);
    }
  }, [level, initLevel]);

  // Reset current level
  const handleReset = useCallback(() => {
    initLevel(level);
  }, [level, initLevel]);

  const allSlotsFilled = slots.every(slot => slot !== null);

  // Get instruction text based on category and direction
  const getInstruction = () => {
    const isDesc = levelConfig.direction === 'desc';
    
    switch (levelConfig.category) {
      case 'numbers':
        return isDesc ? 'BIG → SMALL' : 'SMALL → BIG';
      case 'alphabet':
        return isDesc ? 'Z → A' : 'A → Z';
      case 'animals':
        return isDesc ? 'BIG → SMALL' : 'SMALL → BIG';
      case 'shapes':
        return isDesc ? 'MANY → FEW' : 'FEW → MANY';
      case 'colors':
        return 'RAINBOW ORDER';
      default:
        return 'SORT IT!';
    }
  };

  // Get category icon
  const getCategoryIcon = () => {
    switch (levelConfig.category) {
      case 'numbers': return '🔢';
      case 'alphabet': return '🔤';
      case 'animals': return '🦁';
      case 'shapes': return '🔷';
      case 'colors': return '🎨';
      default: return '🎯';
    }
  };

  if (gameComplete) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-light-wood">
        <ConfettiEffect isActive={true} />
        
        <div className="retro-card rounded-lg p-8 text-center max-w-md">
          <div className="text-6xl mb-4">🏆</div>
          <h2 className="font-pixel text-green-contrast text-xl mb-4">
            GAME COMPLETE!
          </h2>
          <p className="font-retro text-dark text-xl mb-4">
            You finished all 50 levels!
          </p>
          <div className="retro-panel rounded-lg p-4 mb-6">
            <span className="font-retro text-white text-white-contrast">FINAL SCORE</span>
            <div className="font-pixel text-orange-contrast text-2xl mt-2">{score}</div>
          </div>
          <button
            onClick={onBack}
            className="retro-btn retro-btn-primary px-8 py-4 rounded-lg font-pixel text-sm"
          >
            PLAY AGAIN
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6 bg-light-wood">
      <ConfettiEffect isActive={isLevelComplete} />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="retro-btn retro-btn-secondary px-4 py-2 rounded-lg font-pixel text-xs"
        >
          ← EXIT
        </button>
        
        <div className="retro-panel px-4 py-2 rounded-lg">
          <span className="font-pixel text-white text-xs text-white-contrast">LV {level}</span>
        </div>
        
        <div className="retro-panel px-4 py-2 rounded-lg">
          <span className="font-retro text-white text-lg mr-2 text-white-contrast">SCORE:</span>
          <span className="font-pixel text-orange-contrast text-xs">{score}</span>
        </div>
      </div>

      {/* Level Info */}
      <div className="max-w-2xl mx-auto mb-6">
        <div className="retro-panel rounded-lg p-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-3xl">{getCategoryIcon()}</span>
            <span className="font-pixel text-white text-sm text-white-contrast">
              {levelConfig.category.toUpperCase()}
            </span>
          </div>
          
          <div className="inline-block bg-black/30 px-6 py-2 rounded border-2 border-white/30">
            <span className="font-pixel text-white text-sm text-white-contrast">
              {getInstruction()}
            </span>
          </div>
        </div>
      </div>

      {/* Target Area (Slots) */}
      <div className="max-w-4xl mx-auto mb-6">
        <div className="text-center mb-3">
          <span className="font-retro text-dark text-xl font-bold">
            YOUR ANSWER
          </span>
        </div>
        
        <div 
          className={`flex flex-wrap justify-center gap-3 p-4 bg-white/20 rounded-xl border-4 ${
            isWrong ? 'border-red-500 animate-shake' : 'border-white/30'
          }`}
        >
          {slots.map((item, index) => (
            <div
              key={index}
              onClick={() => handleSlotCardClick(index)}
              className={`
                relative w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24
                flex items-center justify-center
                rounded-lg border-4
                transition-all duration-200
                ${item 
                  ? 'border-green-500 bg-green-100 cursor-pointer' 
                  : 'border-dashed border-gray-500 bg-white/30'
                }
              `}
            >
              {/* Slot number */}
              <div className="absolute -top-2 -left-2 w-6 h-6 flex items-center justify-center bg-retro-panel border-2 border-green-700 rounded-full">
                <span className="font-pixel text-white text-[10px]">{index + 1}</span>
              </div>
              
              {item ? (
                <div className="animate-pixel-pop">
                  <Card item={item} isInSlot={true} onClick={() => handleSlotCardClick(index)} />
                </div>
              ) : (
                <span className="font-pixel text-gray-500 text-xl">?</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center justify-center mb-6">
        <div className="w-16 h-1 bg-orange-400 rounded" />
        <span className="mx-4 text-2xl">🎮</span>
        <div className="w-16 h-1 bg-orange-400 rounded" />
      </div>

      {/* Source Area */}
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-3">
          <span className="font-retro text-dark text-xl font-bold">
            CLICK CARDS TO SORT
          </span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-3 p-4 bg-white/20 rounded-xl border-2 border-white/30">
          {sourceItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => handleCardClick(item, index)}
              className="cursor-pointer transition-transform hover:scale-105 active:scale-95"
            >
              <Card item={item} />
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      {!isLevelComplete ? (
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={handleReset}
            className="retro-btn bg-gray-400 hover:bg-gray-500 text-white px-6 py-3 rounded-lg font-pixel text-xs"
          >
            🔄 RESET
          </button>
          
          <button
            onClick={handleCheck}
            disabled={!allSlotsFilled}
            className={`
              px-8 py-4 rounded-lg font-pixel text-sm
              ${allSlotsFilled 
                ? 'retro-btn retro-btn-primary' 
                : 'bg-gray-400 text-gray-200 border-4 border-gray-500 cursor-not-allowed'
              }
            `}
          >
            ✓ CHECK
          </button>
        </div>
      ) : (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-pop">
          <div className="retro-card rounded-lg p-8 text-center max-w-sm w-full">
            <div className="text-5xl mb-4 animate-retro-float">🎉</div>
            <h2 className="font-pixel text-green-contrast text-lg mb-2">
              CORRECT!
            </h2>
            <div className="retro-panel rounded-lg p-4 mb-4">
              <span className="font-retro text-white text-white-contrast">+{100 + level * 10} POINTS</span>
            </div>
            <p className="font-retro text-dark text-lg mb-6">
              Next: Level {level + 1}
            </p>
            <button
              onClick={handleNextLevel}
              className="retro-btn retro-btn-primary w-full py-4 rounded-lg font-pixel text-sm"
            >
              NEXT LEVEL →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressiveGame;
