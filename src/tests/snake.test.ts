import { describe, it, expect } from 'vitest';
import { moveSnake, isValidDirectionChange } from '../game/snake';
import { Position } from '../game/types';

describe('Snake movement and direction validation tests', () => {
  const initialSnake: Position[] = [
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 10, y: 12 },
  ];

  it('moves snake UP correctly (without growth)', () => {
    const result = moveSnake(initialSnake, 'UP', false);
    expect(result).toEqual([
      { x: 10, y: 9 },
      { x: 10, y: 10 },
      { x: 10, y: 11 },
    ]);
    expect(result.length).toBe(3);
  });

  it('moves snake RIGHT correctly and grows', () => {
    const result = moveSnake(initialSnake, 'RIGHT', true);
    expect(result).toEqual([
      { x: 11, y: 10 },
      { x: 10, y: 10 },
      { x: 10, y: 11 },
      { x: 10, y: 12 },
    ]);
    expect(result.length).toBe(4);
  });

  it('validates 180 degree direction changes correctly', () => {
    expect(isValidDirectionChange('UP', 'DOWN')).toBe(false);
    expect(isValidDirectionChange('DOWN', 'UP')).toBe(false);
    expect(isValidDirectionChange('LEFT', 'RIGHT')).toBe(false);
    expect(isValidDirectionChange('RIGHT', 'LEFT')).toBe(false);

    expect(isValidDirectionChange('UP', 'LEFT')).toBe(true);
    expect(isValidDirectionChange('UP', 'RIGHT')).toBe(true);
    expect(isValidDirectionChange('LEFT', 'UP')).toBe(true);
    expect(isValidDirectionChange('LEFT', 'DOWN')).toBe(true);
  });
});
