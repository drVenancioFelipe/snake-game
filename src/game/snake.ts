import { Position, Direction } from './types';
import { DIRECTIONS, OPPOSITE_DIRECTIONS } from './constants';

/**
 * Moves the snake in the specified direction.
 * If grow is true, a new segment is added at the head and the tail is kept.
 * Otherwise, the tail segment is removed to maintain size.
 */
export function moveSnake(
  snake: Position[],
  direction: Direction,
  grow: boolean
): Position[] {
  if (snake.length === 0) return [];

  const head = snake[0];
  const offset = DIRECTIONS[direction];
  
  // Calculate new head position
  const newHead: Position = {
    x: head.x + offset.x,
    y: head.y + offset.y,
  };

  // If newHead goes out of bounds, we still return it so the collision system can detect the crash
  const newSnake = [newHead, ...snake];
  
  if (!grow) {
    newSnake.pop(); // Remove tail
  }
  
  return newSnake;
}

/**
 * Validates if the next direction is a valid move from the current direction
 * preventing 180 degree turns.
 */
export function isValidDirectionChange(current: Direction, next: Direction): boolean {
  return OPPOSITE_DIRECTIONS[current] !== next;
}
