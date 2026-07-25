import { useEffect, useRef } from 'react';

interface GameLoopConfig {
  speedFps: number;    // Logic updates per second (ticks)
  isActive: boolean;    // Is the loop currently running
  onTick: () => void;   // Logic tick callback
  onRender: (deltaTime: number) => void; // Render frame callback (runs at maximum display refresh rate)
}

/**
 * Custom React Hook implementing a decoupled Game Loop.
 * 
 * DESIGN DECISION EXPLANATION:
 * We decouple the rendering updates from the game's logic updates:
 * 1. Rendering loop (onRender): Runs at the browser's maximum frame rate (typically 60+ FPS). 
 *    This allows us to draw smooth animations (food glowing pulse, death fades, particle bursts) without lag.
 * 2. Logic loop (onTick): Runs at a variable, slower rate (e.g. 8 to 18 updates/sec).
 *    This dictates the movement of the snake. If they ran at the same rate, the snake would move way too fast,
 *    or the animations would feel extremely choppy at 10 FPS.
 * 
 * Delta Time is used to accumulate time between animation frames. Once the accumulated time
 * exceeds the step interval (1000ms / speedFps), a logic tick is triggered.
 */
export function useAnimationFrame({ speedFps, isActive, onTick, onRender }: GameLoopConfig) {
  const requestRef = useRef<number | null>(null);
  const prevTimeRef = useRef<number | null>(null);
  const accumulatorRef = useRef<number>(0);

  const onTickRef = useRef(onTick);
  const onRenderRef = useRef(onRender);

  // Keep references fresh to avoid resetting the RAF loop on every state change
  useEffect(() => {
    onTickRef.current = onTick;
    onRenderRef.current = onRender;
  });

  useEffect(() => {
    if (!isActive) {
      prevTimeRef.current = null;
      accumulatorRef.current = 0;
      if (requestRef.current !== null) {
        cancelAnimationFrame(requestRef.current);
        requestRef.current = null;
      }
      return;
    }

    const loop = (timestamp: number) => {
      if (prevTimeRef.current === null) {
        prevTimeRef.current = timestamp;
        requestRef.current = requestAnimationFrame(loop);
        return;
      }

      // Delta time is the elapsed time in milliseconds
      const deltaTime = timestamp - prevTimeRef.current;
      prevTimeRef.current = timestamp;

      // Cap delta time to prevent giant logic steps if the browser tab loses focus
      const cappedDelta = Math.min(deltaTime, 100);

      // 1. Trigger render callback (runs at 60 FPS) for smooth visual updates
      onRenderRef.current(cappedDelta);

      // 2. Accumulate delta time for logic updates (runs at speedFps)
      const tickInterval = 1000 / speedFps;
      accumulatorRef.current += cappedDelta;

      while (accumulatorRef.current >= tickInterval) {
        onTickRef.current();
        accumulatorRef.current -= tickInterval;
      }

      requestRef.current = requestAnimationFrame(loop);
    };

    requestRef.current = requestAnimationFrame(loop);
    return () => {
      if (requestRef.current !== null) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isActive, speedFps]);
}
export default useAnimationFrame;
