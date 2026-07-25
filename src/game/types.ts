export interface Position {
  x: number;
  y: number;
}

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export type GameState = 'IDLE' | 'RUNNING' | 'PAUSED' | 'GAME_OVER';

export interface GameSettings {
  gridSize: number; // number of cells in width/height (e.g. 20x20)
  initialSpeed: number; // starting FPS
  maxSpeed: number; // cap on FPS
  growthRate: number; // how many segments to add per food
}
