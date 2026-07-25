import { useEffect, useRef } from 'react';

/**
 * Custom React hook to capture keyboard events for controlling the snake and managing state.
 * Prevents page scrolling when space or arrow keys are pressed.
 */
export function useKeyboard(onKeyPress: (key: string) => void, active: boolean) {
  const callbackRef = useRef(onKeyPress);

  // Keep callback ref updated to avoid resetting the event listener
  useEffect(() => {
    callbackRef.current = onKeyPress;
  }, [onKeyPress]);

  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const targetKeys = [
        'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
        'w', 's', 'a', 'd', 'W', 'S', 'A', 'D',
        ' ', 'Enter', 'r', 'R'
      ];

      if (targetKeys.includes(event.key) || targetKeys.includes(event.code)) {
        // Prevent scroll on Space and Arrow keys
        if ([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
          event.preventDefault();
        }
        callbackRef.current(event.key);
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [active]);
}
export default useKeyboard;
