import { useState, useEffect, useCallback, useRef } from 'react';
import { Position, Direction, GameState } from '../game/types';
import { GRID_SIZE, DIRECTIONS } from '../game/constants';
import { moveSnake, isValidDirectionChange } from '../game/snake';
import { generateFood } from '../game/food';
import { checkWallCollision, checkSelfCollision } from '../game/collision';
import { getSpeed } from '../game/helpers';
import { drawGame, Particle } from '../game/renderer';
import useLocalStorage from './useLocalStorage';
import useKeyboard from './useKeyboard';
import useAnimationFrame from './useAnimationFrame';
import sfx from '../utils/audio';

const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];

const INITIAL_DIRECTION: Direction = 'UP';

export function useGame() {
  // Game States
  const [gameState, setGameState] = useState<GameState>('IDLE');
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Position>({ x: -1, y: -1 });
  const [score, setScore] = useState<number>(0);

  // Persistent Storage for High Score and Mute Settings
  const [highScore, setHighScore] = useLocalStorage<number>('snake_high_score', 0);
  const [isMuted, setIsMuted] = useLocalStorage<boolean>('snake_muted', false);

  // Canvas Reference
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Direction queueing to prevent self-collision on rapid inputs
  const nextDirectionRef = useRef<Direction>(INITIAL_DIRECTION);

  // Visual effects and animation frames
  const particlesRef = useRef<Particle[]>([]);
  const foodPulseRef = useRef<number>(0);
  const deathAnimationRef = useRef<number>(0);

  // Dynamically calculate Speed (FPS) based on score
  const speedFps = getSpeed(score);

  // Sync mute state with Audio utility
  useEffect(() => {
    sfx.setMute(isMuted);
  }, [isMuted]);

  // Spawn visual burst particles when food is eaten
  const spawnParticles = useCallback((px: number, py: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const cellWidth = canvas.width / GRID_SIZE;
    const cellHeight = canvas.height / GRID_SIZE;
    
    // Center of the food cell
    const centerX = px * cellWidth + cellWidth / 2;
    const centerY = py * cellHeight + cellHeight / 2;

    const newParticles: Particle[] = [];
    for (let i = 0; i < 16; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 3.5;
      newParticles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 4,
        color: Math.random() > 0.4 ? '#F43F5E' : '#22C55E', // Rose and Green particles
        alpha: 1.0,
        life: 0,
        maxLife: 30 + Math.random() * 20, // Frames of life
      });
    }

    particlesRef.current = [...particlesRef.current, ...newParticles];
  }, []);

  // Initialize/Reset Game
  const startGame = useCallback(() => {
    const freshSnake = [...INITIAL_SNAKE];
    const initialFood = generateFood(freshSnake, GRID_SIZE);
    
    setSnake(freshSnake);
    setDirection(INITIAL_DIRECTION);
    nextDirectionRef.current = INITIAL_DIRECTION;
    setFood(initialFood);
    setScore(0);
    particlesRef.current = [];
    foodPulseRef.current = 0;
    deathAnimationRef.current = 0;
    setGameState('RUNNING');
  }, []);

  const pauseGame = useCallback(() => {
    setGameState((prev) => (prev === 'RUNNING' ? 'PAUSED' : prev));
  }, []);

  const resumeGame = useCallback(() => {
    setGameState((prev) => (prev === 'PAUSED' ? 'RUNNING' : prev));
  }, []);

  const restartGame = useCallback(() => {
    startGame();
  }, [startGame]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, [setIsMuted]);

  // Logic Tick: updates game board state (independent tick rate)
  const handleGameTick = useCallback(() => {
    if (gameState !== 'RUNNING') return;

    // Apply the queued direction change for this step
    const currentDir = nextDirectionRef.current;
    setDirection(currentDir);

    const head = snake[0];
    const offset = DIRECTIONS[currentDir];
    const targetHead: Position = { x: head.x + offset.x, y: head.y + offset.y };

    // Check if snake will eat food
    const eatsFood = targetHead.x === food.x && targetHead.y === food.y;

    let newSnake: Position[];
    if (eatsFood) {
      // Move and grow snake
      newSnake = moveSnake(snake, currentDir, true);
      
      // Play coin beep sound
      sfx.playEat();
      
      // Particle burst
      spawnParticles(food.x, food.y);
      
      // Increment score
      const nextScore = score + 1;
      setScore(nextScore);
      
      // Update high score
      if (nextScore > highScore) {
        setHighScore(nextScore);
      }
      
      // Spawn new food position
      const newFood = generateFood(newSnake, GRID_SIZE);
      setFood(newFood);
    } else {
      // Just move snake
      newSnake = moveSnake(snake, currentDir, false);
    }

    // Verify boundary/self collision
    const hitWall = checkWallCollision(newSnake[0], GRID_SIZE);
    const hitSelf = checkSelfCollision(newSnake);

    if (hitWall || hitSelf) {
      setGameState('GAME_OVER');
      sfx.playGameOver();
      deathAnimationRef.current = 0; // Trigger death visual sequence
      return;
    }

    setSnake(newSnake);
  }, [snake, food, score, gameState, highScore, setHighScore, spawnParticles]);

  // Rendering Tick: draws current state and runs smooth visual transitions (60 FPS)
  const handleRenderFrame = useCallback(
    (deltaTime: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 1. Advance food glowing pulse
      foodPulseRef.current = (foodPulseRef.current + deltaTime / 1000) % 1.0;

      // 2. Advance death screen transitions
      if (gameState === 'GAME_OVER' && deathAnimationRef.current < 1.0) {
        deathAnimationRef.current = Math.min(1.0, deathAnimationRef.current + deltaTime / 600); // 600ms transition
      }

      // 3. Update particle dynamics
      particlesRef.current = particlesRef.current
        .map((p) => {
          return {
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vx: p.vx * 0.96, // air resistance friction
            vy: p.vy * 0.96,
            alpha: Math.max(0, 1 - p.life / p.maxLife),
            life: p.life + 1,
          };
        })
        .filter((p) => p.life < p.maxLife);

      // 4. Render everything to canvas
      drawGame({
        ctx,
        snake,
        food,
        direction,
        gameState,
        gridSize: GRID_SIZE,
        width: canvas.width,
        height: canvas.height,
        foodPulse: foodPulseRef.current,
        deathAnimationProgress: deathAnimationRef.current,
        particles: particlesRef.current,
      });
    },
    [snake, food, direction, gameState]
  );

  // Dynamic game loop orchestrator
  useAnimationFrame({
    speedFps,
    isActive: gameState === 'RUNNING' || gameState === 'GAME_OVER',
    onTick: handleGameTick,
    onRender: handleRenderFrame,
  });

  // Re-draw canvas on non-running frames to ensure clean transitions (Pause/Idle)
  useEffect(() => {
    if (gameState === 'PAUSED' || gameState === 'IDLE') {
      handleRenderFrame(0);
    }
  }, [gameState, handleRenderFrame]);

  // Handle direction changing requests
  const changeDirection = useCallback(
    (newDir: Direction) => {
      if (gameState !== 'RUNNING') return;
      
      // Validate direction changes relative to the LAST QUEUED direction
      // to prevent self-collision on rapid key presses
      if (isValidDirectionChange(direction, newDir) && isValidDirectionChange(nextDirectionRef.current, newDir)) {
        nextDirectionRef.current = newDir;
      }
    },
    [direction, gameState]
  );

  // Keyboard navigation mappings
  const handleKeyPress = useCallback(
    (key: string) => {
      const lowerKey = key.toLowerCase();

      // Direction keys
      if (lowerKey === 'w' || key === 'ArrowUp') {
        changeDirection('UP');
      } else if (lowerKey === 's' || key === 'ArrowDown') {
        changeDirection('DOWN');
      } else if (lowerKey === 'a' || key === 'ArrowLeft') {
        changeDirection('LEFT');
      } else if (lowerKey === 'd' || key === 'ArrowRight') {
        changeDirection('RIGHT');
      }
      
      // Hotkey actions
      else if (key === ' ') {
        if (gameState === 'RUNNING') {
          pauseGame();
        } else if (gameState === 'PAUSED') {
          resumeGame();
        }
      } else if (key === 'Enter') {
        if (gameState === 'IDLE') {
          startGame();
        } else if (gameState === 'GAME_OVER') {
          restartGame();
        }
      } else if (lowerKey === 'r') {
        if (gameState === 'RUNNING' || gameState === 'PAUSED' || gameState === 'GAME_OVER') {
          restartGame();
        }
      }
    },
    [gameState, changeDirection, pauseGame, resumeGame, startGame, restartGame]
  );

  // Hook keyboard listener
  useKeyboard(handleKeyPress, true);

  return {
    canvasRef,
    gameState,
    snake,
    direction,
    food,
    score,
    highScore,
    isMuted,
    toggleMute,
    startGame,
    pauseGame,
    resumeGame,
    restartGame,
    changeDirection,
  };
}
export default useGame;
