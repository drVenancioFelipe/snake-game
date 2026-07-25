/**
 * Returns the game speed (in ticks per second/FPS) based on the current score.
 * Progression:
 * - Score 0-9: 8 FPS
 * - Score 10-19: 10 FPS
 * - Score 20-39: 12 FPS
 * - Score 40-59: 15 FPS
 * - Score 60+: 18 FPS (max limit)
 */
export function getSpeed(score: number): number {
  if (score >= 60) return 18;
  if (score >= 40) return 15;
  if (score >= 20) return 12;
  if (score >= 10) return 10;
  return 8;
}
