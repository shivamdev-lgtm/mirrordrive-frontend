import { useEffect, useState } from "react";

/**
 * useDebounce - returns a debounced version of the input value
 * @param value - The value to debounce
 * @param delay - Debounce delay in milliseconds (default 300ms)
 */
export const useDebounce = <T>(value: T, delay: number = 500): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);

    // Cleanup timeout if value changes before delay
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};
