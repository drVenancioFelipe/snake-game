import React from 'react';
import Button from './Button';

interface GameOverProps {
  score: number;
  highScore: number;
  onRestart: () => void;
}

export const GameOver: React.FC<GameOverProps> = ({
  score,
  highScore,
  onRestart,
}) => {
  const isNewHighScore = score > 0 && score === highScore;

  return (
    <div 
      className="absolute inset-0 flex flex-col items-center justify-center bg-gameBg/80 backdrop-blur-sm animate-fade-in z-20"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-over-title"
    >
      <div className="text-center p-6 max-w-sm w-full mx-4 rounded-3xl bg-gameSurface/95 border border-slate-800 shadow-2xl transform transition-all duration-300 scale-100">
        {/* Skull or game-over emoji */}
        <div className="text-5xl mb-4 animate-bounce" aria-hidden="true">💀</div>
        
        {/* Title */}
        <h2 
          id="game-over-title" 
          className="text-4xl font-extrabold text-foodRose mb-2 tracking-wide uppercase font-outfit"
        >
          Game Over
        </h2>
        
        {/* Score summaries */}
        <div className="flex flex-col gap-2 my-6 p-4 rounded-xl bg-slate-950/40 border border-slate-900/60">
          <div className="flex justify-between items-center px-2">
            <span className="text-slate-400 text-sm font-medium">Final Score</span>
            <span className="text-2xl font-bold text-snakeGreen font-outfit tabular-nums">{score}</span>
          </div>
          <div className="flex justify-between items-center px-2 border-t border-slate-900/40 pt-2">
            <span className="text-slate-400 text-sm font-medium">Best Score</span>
            <span className="text-lg font-semibold text-slate-200 font-outfit tabular-nums">{highScore}</span>
          </div>
          {isNewHighScore && (
            <div className="mt-2 text-xs font-bold text-snakeGreen animate-pulse">
              🎉 NEW HIGH SCORE! 🎉
            </div>
          )}
        </div>

        {/* Play Again Button */}
        <Button
          onClick={onRestart}
          variant="danger"
          size="lg"
          className="w-full text-base py-3.5"
          aria-label="Play Again"
        >
          Play Again
        </Button>
        <p className="text-[10px] text-slate-500 mt-3">
          Press <kbd className="px-1 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-[9px]">Enter</kbd> or <kbd className="px-1 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-[9px]">R</kbd>
        </p>
      </div>
    </div>
  );
};

export default GameOver;
