import React from 'react';
import Button from './Button';

interface StartOverlayProps {
  onStart: () => void;
}

export const StartOverlay: React.FC<StartOverlayProps> = ({ onStart }) => {
  return (
    <div 
      className="absolute inset-0 flex flex-col items-center justify-center bg-gameBg/90 backdrop-blur-sm z-20"
      role="dialog"
      aria-modal="true"
      aria-labelledby="start-title"
    >
      <div className="text-center p-6 max-w-sm w-full mx-4 flex flex-col items-center">
        {/* Animated Snake Icon */}
        <div className="w-20 h-20 bg-gradient-to-tr from-snakeDark to-snakeGreen rounded-3xl flex items-center justify-center shadow-xl shadow-snakeGreen/20 mb-6 animate-pulse">
          <span className="text-5xl" role="img" aria-label="Snake Logo">🐍</span>
        </div>
        
        {/* Title */}
        <h1 
          id="start-title" 
          className="text-4xl font-extrabold text-slate-100 tracking-wider mb-2 font-outfit uppercase"
        >
          Snake Arcade
        </h1>
        <p className="text-sm text-slate-400 mb-8 font-medium">
          A premium HTML5 canvas game
        </p>

        {/* Start Button */}
        <Button
          onClick={onStart}
          variant="primary"
          size="lg"
          className="w-full text-base py-3.5 mb-2"
          aria-label="Start Game"
        >
          Start Game
        </Button>
        
        <p className="text-[10px] text-slate-500">
          Press <kbd className="px-1 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-[9px]">Enter</kbd> to begin
        </p>
      </div>
    </div>
  );
};

export default StartOverlay;
