import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-light-sky">
      {/* Top decoration */}
      <div className="w-full max-w-2xl mb-6 text-center">
        <div className="retro-panel px-6 py-3 rounded-lg inline-block">
          <span className="font-pixel text-white text-xs md:text-sm animate-retro-blink text-white-contrast">
            SORTING ADVENTURE
          </span>
        </div>
      </div>

      {/* Main Title */}
      <div className="text-center mb-10">
        <div className="relative inline-block">
          <h1 className="font-pixel text-3xl md:text-5xl lg:text-6xl mb-2 text-orange-contrast leading-relaxed">
            LITTLE
          </h1>
          <h1 className="font-pixel text-3xl md:text-5xl lg:text-6xl text-orange-contrast leading-relaxed">
            SORTER
          </h1>
          
          {/* Decorative pixels */}
          <div className="absolute -top-3 -left-3 w-4 h-4 bg-red-400 border-2 border-red-600" />
          <div className="absolute -top-3 -right-3 w-4 h-4 bg-blue-400 border-2 border-blue-600" />
          <div className="absolute -bottom-3 -left-3 w-4 h-4 bg-green-400 border-2 border-green-600" />
          <div className="absolute -bottom-3 -right-3 w-4 h-4 bg-yellow-400 border-2 border-yellow-600" />
        </div>
        
        <p className="font-retro text-dark text-2xl md:text-3xl mt-6 tracking-wide">
          Fun Learning Game for Kids!
        </p>
      </div>

      {/* START Button */}
      <div className="relative mb-8">
        <button
          onClick={onStart}
          className="retro-btn retro-btn-primary px-10 py-5 rounded-lg font-pixel text-base md:text-lg animate-retro-float"
        >
          ▶ START GAME
        </button>
        
        {/* Glow effect */}
        <div className="absolute inset-0 bg-orange-400/40 blur-xl rounded-full -z-10 animate-pulse" />
      </div>

      {/* Instructions */}
      <div className="retro-panel-light px-6 py-4 rounded-lg max-w-md">
        <p className="font-retro text-dark text-center text-xl leading-relaxed">
          <span className="font-bold text-orange-contrast">HOW TO PLAY:</span>
          <br />
          Click the cards to put them
          <br />
          in the right order!
        </p>
      </div>

      {/* Footer decoration */}
      <div className="mt-8 flex gap-4 text-3xl">
        <span>🌟</span>
        <span>🎯</span>
        <span>🏆</span>
      </div>
    </div>
  );
};

export default StartScreen;
