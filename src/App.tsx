import React from 'react';
import useGame from './hooks/useGame';
import ScoreBoard from './components/ScoreBoard';
import Canvas from './components/Canvas';
import Controls from './components/Controls';
import StartOverlay from './components/StartOverlay';
import PauseOverlay from './components/PauseOverlay';
import GameOver from './components/GameOver';

export const App: React.FC = () => {
  const {
    canvasRef,
    gameState,
    direction,
    score,
    highScore,
    isMuted,
    toggleMute,
    startGame,
    resumeGame,
    restartGame,
    changeDirection,
  } = useGame();

  return (
    <div className="flex flex-col items-center justify-between min-h-screen w-full py-6 px-4 bg-gameBg text-textGray select-none">
      {/* Title Header */}
      <header className="text-center mb-2">
        <div className="flex items-center justify-center gap-2">
          <span className="text-2xl" role="img" aria-label="snake icon">🐍</span>
          <span className="font-outfit text-xl font-bold uppercase tracking-[0.2em] text-slate-300">
            Snake Arcade
          </span>
        </div>
      </header>

      {/* Main Game Card */}
      <main className="flex flex-col items-center gap-4 w-full max-w-lg">
        {/* HUD Scoreboard */}
        <ScoreBoard
          score={score}
          highScore={highScore}
          isMuted={isMuted}
          onToggleMute={toggleMute}
        />

        {/* Viewport Frame */}
        <div className="relative w-full">
          <Canvas canvasRef={canvasRef} />

          {/* Game Over Screen */}
          {gameState === 'GAME_OVER' && (
            <GameOver
              score={score}
              highScore={highScore}
              onRestart={restartGame}
            />
          )}

          {/* Pause Menu Screen */}
          {gameState === 'PAUSED' && (
            <PauseOverlay
              onResume={resumeGame}
              onRestart={restartGame}
            />
          )}

          {/* Start Screen Splash */}
          {gameState === 'IDLE' && (
            <StartOverlay onStart={startGame} />
          )}
        </div>
      </main>

      {/* Bottom Controls / Keys */}
      <footer className="w-full flex justify-center mt-2">
        <Controls
          onDirectionChange={changeDirection}
          currentDirection={direction}
        />
      </footer>
    </div>
  );
};

export default App;
