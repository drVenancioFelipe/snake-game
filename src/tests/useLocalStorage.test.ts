import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from '../hooks/useLocalStorage';

describe('useLocalStorage custom hook tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('initializes with default value if no storage value exists', () => {
    const { result } = renderHook(() => useLocalStorage('high_score_key', 10));
    const [value] = result.current;
    
    expect(value).toBe(10);
  });

  it('reads existing storage value on initialization', () => {
    window.localStorage.setItem('high_score_key', JSON.stringify(150));
    
    const { result } = renderHook(() => useLocalStorage('high_score_key', 0));
    const [value] = result.current;
    
    expect(value).toBe(150);
  });

  it('updates state and sets item in localStorage correctly', () => {
    const { result } = renderHook(() => useLocalStorage('high_score_key', 0));
    const [, setValue] = result.current;

    act(() => {
      setValue(32);
    });

    expect(result.current[0]).toBe(32);
    expect(window.localStorage.getItem('high_score_key')).toBe('32');
  });

  it('handles functional state updates correctly', () => {
    const { result } = renderHook(() => useLocalStorage('high_score_key', 10));
    const [, setValue] = result.current;

    act(() => {
      setValue((prev) => prev + 5);
    });

    expect(result.current[0]).toBe(15);
    expect(window.localStorage.getItem('high_score_key')).toBe('15');
  });
});
