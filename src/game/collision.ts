import { Position } from './types';

/**
 * Checks if the snake's head has collided with the outer walls.
 */
export function checkWallCollision(head: Position, gridSize: number): boolean {
  return head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize;
}

/**
 * Checks if the snake's head has collided with any part of its body.
 */
export function checkSelfCollision(snake: Position[]): boolean {
  if (snake.length <= 4) return false; // Impossible to collide with body with length < 5
  
  const head = snake[0];
  // Start check from index 1 (excluding head itself)
  for (let i = 1; i < snake.length; i++) {
    if (snake[i].x === head.x && snake[i].y === head.y) {
      return true;
    }
  }
  return false;
}
