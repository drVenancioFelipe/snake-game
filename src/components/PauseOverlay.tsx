import React from 'react';
import Button from './Button';

interface PauseOverlayProps {
  onResume: () => void;
  onRestart: () => void;
}

export const PauseOverlay: React.FC<PauseOverlayProps> = ({
  onResume,
  onRestart,
}) => {
  return (
    <div 
      className="absolute inset-0 flex flex-col items-center justify-center bg-gameBg/70 backdrop-blur-md animate-fade-in z-20"
      role="dialog"
      aria-modal="true"
      aria-label="Game paused menu"
    >
      {/* Title */}
      <h2 className="text-3xl font-extrabold text-slate-100 mb-2 tracking-widest font-outfit uppercase">
        Game Paused
      </h2>
      <p className="text-sm text-slate-400 mb-8 font-medium">
        Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-xs">Space</kbd> to resume
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-64 sm:w-auto">
        <Button
          onClick={onResume}
          variant="primary"
          size="md"
          className="w-full sm:w-36"
          aria-label="Resume Game"
        >
          Resume
        </Button>
        <Button
          onClick={onRestart}
          variant="secondary"
          size="md"
          className="w-full sm:w-36"
          aria-label="Restart Game"
        >
          Restart
        </Button>
      </div>
    </div>
  );
};

export default PauseOverlay;
