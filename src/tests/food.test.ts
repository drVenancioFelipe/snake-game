import { describe, it, expect } from 'vitest';
import { generateFood } from '../game/food';
import { Position } from '../game/types';

describe('Food generation tests', () => {
  const gridSize = 20;

  it('generates food within grid boundaries', () => {
    const snake: Position[] = [{ x: 10, y: 10 }];
    const food = generateFood(snake, gridSize);

    expect(food.x).toBeGreaterThanOrEqual(0);
    expect(food.x).toBeLessThan(gridSize);
    expect(food.y).toBeGreaterThanOrEqual(0);
    expect(food.y).toBeLessThan(gridSize);
  });

  it('does not generate food on top of the snake body', () => {
    // Occupy almost all cells except one
    const snake: Position[] = [];
    for (let x = 0; x < gridSize; x++) {
      for (let y = 0; y < gridSize; y++) {
        if (x === 5 && y === 5) continue; // Keep this cell free
        snake.push({ x, y });
      }
    }

    const food = generateFood(snake, gridSize);
    // Food must spawn in the only remaining free spot (5, 5)
    expect(food).toEqual({ x: 5, y: 5 });
  });

  it('returns fallback coordinates if board is completely full', () => {
    const snake: Position[] = [];
    for (let x = 0; x < gridSize; x++) {
      for (let y = 0; y < gridSize; y++) {
        snake.push({ x, y });
      }
    }

    const food = generateFood(snake, gridSize);
    // Should trigger full board guard
    expect(food).toEqual({ x: -1, y: -1 });
  });
});
