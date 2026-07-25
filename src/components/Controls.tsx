import React from 'react';
import { Direction } from '../game/types';

interface ControlsProps {
  onDirectionChange: (direction: Direction) => void;
  currentDirection: Direction;
}

export const Controls: React.FC<ControlsProps> = ({
  onDirectionChange,
  currentDirection,
}) => {
  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-lg mt-2">
      {/* On-screen D-Pad (Mobile / Tablet friendly) */}
      <div 
        className="flex flex-col items-center gap-2"
        aria-label="Mobile game controller D-pad"
        role="group"
      >
        {/* Row 1: UP */}
        <button
          onClick={() => onDirectionChange('UP')}
          className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 shadow-lg transition-all active:scale-90 focus:outline-none focus:ring-2 focus:ring-snakeGreen ${
            currentDirection === 'UP'
              ? 'bg-snakeGreen text-gameBg border-snakeGreen'
              : 'bg-gameSurface text-textGray border-slate-700 hover:bg-slate-700'
          }`}
          aria-label="Move Up"
        >
          {/* Arrow UP SVG */}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>

        {/* Row 2: LEFT, DOWN, RIGHT */}
        <div className="flex gap-4">
          <button
            onClick={() => onDirectionChange('LEFT')}
            className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 shadow-lg transition-all active:scale-90 focus:outline-none focus:ring-2 focus:ring-snakeGreen ${
              currentDirection === 'LEFT'
                ? 'bg-snakeGreen text-gameBg border-snakeGreen'
                : 'bg-gameSurface text-textGray border-slate-700 hover:bg-slate-700'
            }`}
            aria-label="Move Left"
          >
            {/* Arrow LEFT SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={() => onDirectionChange('DOWN')}
            className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 shadow-lg transition-all active:scale-90 focus:outline-none focus:ring-2 focus:ring-snakeGreen ${
              currentDirection === 'DOWN'
                ? 'bg-snakeGreen text-gameBg border-snakeGreen'
                : 'bg-gameSurface text-textGray border-slate-700 hover:bg-slate-700'
            }`}
            aria-label="Move Down"
          >
            {/* Arrow DOWN SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <button
            onClick={() => onDirectionChange('RIGHT')}
            className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 shadow-lg transition-all active:scale-90 focus:outline-none focus:ring-2 focus:ring-snakeGreen ${
              currentDirection === 'RIGHT'
                ? 'bg-snakeGreen text-gameBg border-snakeGreen'
                : 'bg-gameSurface text-textGray border-slate-700 hover:bg-slate-700'
            }`}
            aria-label="Move Right"
          >
            {/* Arrow RIGHT SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Keyboard Shortcuts Hint (Desktop only visual helper) */}
      <div 
        className="hidden md:flex flex-col gap-2 w-full p-4 bg-gameSurface/40 border border-slate-800/80 rounded-2xl text-[11px] text-slate-400"
        aria-label="Keyboard key instructions"
      >
        <span className="font-bold uppercase tracking-wider text-slate-500 mb-1">Keyboard Shortcuts:</span>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1">
          <div className="flex justify-between">
            <span>Move Snake</span>
            <span className="font-mono text-slate-200">WASD / Arrow Keys</span>
          </div>
          <div className="flex justify-between">
            <span>Pause / Resume</span>
            <span className="font-mono text-slate-200">Spacebar</span>
          </div>
          <div className="flex justify-between">
            <span>Start Game</span>
            <span className="font-mono text-slate-200">Enter</span>
          </div>
          <div className="flex justify-between">
            <span>Restart Game</span>
            <span className="font-mono text-slate-200">R Key</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Controls;
