import React from 'react';

interface ScoreBoardProps {
  score: number;
  highScore: number;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  score,
  highScore,
  isMuted,
  onToggleMute,
}) => {
  return (
    <div 
      className="flex items-center justify-between w-full max-w-lg p-4 bg-gameSurface rounded-2xl border border-slate-800 shadow-xl"
      role="banner"
    >
      {/* Scores Section */}
      <div className="flex gap-6">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Score</span>
          <span 
            className="text-2xl font-extrabold text-snakeGreen font-outfit tabular-nums"
            aria-live="polite"
          >
            {score}
          </span>
        </div>
        
        <div className="flex flex-col border-l border-slate-800 pl-6">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">High Score</span>
          <span 
            className="text-2xl font-extrabold text-textGray font-outfit tabular-nums"
          >
            {highScore}
          </span>
        </div>
      </div>

      {/* Sound Toggle Button */}
      <button
        onClick={onToggleMute}
        className="p-3 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 hover:text-textGray rounded-xl border border-slate-700/50 transition-all focus:outline-none focus:ring-2 focus:ring-snakeGreen"
        aria-label={isMuted ? 'Unmute game audio' : 'Mute game audio'}
        title={isMuted ? 'Play Sound' : 'Mute Sound'}
      >
        {isMuted ? (
          /* Muted Speaker Icon */
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="1" y1="1" x2="23" y2="23"></line>
            <path d="M9 9v6a3 3 0 0 0 3 3h1.586l4.707 4.707A1 1 0 0 0 20 22V4a1 1 0 0 0-1.707-.707L13.586 8H12a3 3 0 0 0-3 3z"></path>
          </svg>
        ) : (
          /* Playing Speaker Icon */
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
          </svg>
        )}
      </button>
    </div>
  );
};

export default ScoreBoard;
