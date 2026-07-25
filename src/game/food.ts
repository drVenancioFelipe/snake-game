import { Position } from './types';

/**
 * Generates a random position for the food that does not overlap with the snake.
 * Returns null if the board is completely filled by the snake.
 */
export function generateFood(snake: Position[], gridSize: number): Position {
  const totalCells = gridSize * gridSize;
  
  // Guard to prevent infinite loop if the snake occupies the whole board
  if (snake.length >= totalCells) {
    return { x: -1, y: -1 };
  }

  // Optimize: list all empty cells if snake is very long, or use simple trial & error
  // Trial & error is extremely fast for standard game states
  let food: Position;
  let attempts = 0;
  const maxAttempts = 1000;
  
  do {
    food = {
      x: Math.floor(Math.random() * gridSize),
      y: Math.floor(Math.random() * gridSize),
    };
    attempts++;
  } while (
    attempts < maxAttempts &&
    snake.some((segment) => segment.x === food.x && segment.y === food.y)
  );

  // Fallback: search sequentially for first free space if trial & error hits limit
  if (attempts >= maxAttempts) {
    for (let x = 0; x < gridSize; x++) {
      for (let y = 0; y < gridSize; y++) {
        if (!snake.some((segment) => segment.x === x && segment.y === y)) {
          return { x, y };
        }
      }
    }
  }

  return food;
}
