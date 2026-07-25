import { Direction, GameSettings } from './types';

export const GRID_SIZE = 20;

export const DEFAULT_SETTINGS: GameSettings = {
  gridSize: GRID_SIZE,
  initialSpeed: 8, // FPS
  maxSpeed: 18,    // FPS
  growthRate: 1,
};

export const DIRECTIONS: Record<Direction, { x: number; y: number }> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

export const OPPOSITE_DIRECTIONS: Record<Direction, Direction> = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

// Modern Theme Colors (matching Tailwind and UI specification)
export const COLORS = {
  bg: '#0F172A',         // Dark Slate
  surface: '#1E293B',    // Card/HUD surface
  snakeHead: '#22C55E',  // Vibrant primary green
  snakeBody: '#16A34A',  // Darker shade for 3D body feel
  snakeEye: '#FFFFFF',
  snakePupil: '#0F172A',
  food: '#F43F5E',       // Rose Food
  foodGlow: 'rgba(244, 63, 94, 0.4)',
  gridLine: 'rgba(226, 232, 240, 0.03)',
  gridLineAccent: 'rgba(226, 232, 240, 0.07)',
  scoreText: '#E2E8F0',
};
