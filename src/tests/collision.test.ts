import { describe, it, expect } from 'vitest';
import { checkWallCollision, checkSelfCollision } from '../game/collision';
import { Position } from '../game/types';

describe('Collision detection tests', () => {
  const gridSize = 20;

  describe('Wall Collision', () => {
    it('returns false for head within grid bounds', () => {
      expect(checkWallCollision({ x: 0, y: 0 }, gridSize)).toBe(false);
      expect(checkWallCollision({ x: 10, y: 10 }, gridSize)).toBe(false);
      expect(checkWallCollision({ x: 19, y: 19 }, gridSize)).toBe(false);
    });

    it('returns true when head collides with left boundary', () => {
      expect(checkWallCollision({ x: -1, y: 10 }, gridSize)).toBe(true);
    });

    it('returns true when head collides with right boundary', () => {
      expect(checkWallCollision({ x: 20, y: 10 }, gridSize)).toBe(true);
    });

    it('returns true when head collides with top boundary', () => {
      expect(checkWallCollision({ x: 10, y: -1 }, gridSize)).toBe(true);
    });

    it('returns true when head collides with bottom boundary', () => {
      expect(checkWallCollision({ x: 10, y: 20 }, gridSize)).toBe(true);
    });
  });

  describe('Self Collision', () => {
    it('returns false when snake does not cross itself', () => {
      const snake: Position[] = [
        { x: 10, y: 10 },
        { x: 10, y: 11 },
        { x: 10, y: 12 },
        { x: 11, y: 12 },
      ];
      expect(checkSelfCollision(snake)).toBe(false);
    });

    it('returns true when snake coordinates intersect', () => {
      // Loop crossing itself: Head at {10,11} hits segment at {10,11}
      const snake: Position[] = [
        { x: 10, y: 11 },
        { x: 10, y: 10 },
        { x: 11, y: 10 },
        { x: 11, y: 11 },
        { x: 10, y: 11 }, // Overlap segment
      ];
      expect(checkSelfCollision(snake)).toBe(true);
    });

    it('returns false for small snakes which cannot physical collide with body', () => {
      const snake: Position[] = [
        { x: 10, y: 10 },
        { x: 10, y: 11 },
        { x: 9, y: 11 }, // Length 3
      ];
      expect(checkSelfCollision(snake)).toBe(false);
    });
  });
});
