import { useEffect, useRef, useCallback } from 'react';

interface UseAutoSaveOptions {
  delay?: number;
  onSave: (data: any) => void;
}

export const useAutoSave = <T>(data: T, options: UseAutoSaveOptions) => {
  const { delay = 500, onSave } = options;
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastSavedRef = useRef<string | undefined>(undefined);

  const debouncedSave = useCallback(() => {
    const currentData = JSON.stringify(data);
    
    // Only save if data has actually changed
    if (currentData !== lastSavedRef.current) {
      onSave(data);
      lastSavedRef.current = currentData;
    }
  }, [data, onSave]);

  useEffect(() => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set new timeout
    timeoutRef.current = setTimeout(() => {
      debouncedSave();
    }, delay);

    // Cleanup function
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [data, delay, debouncedSave]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);
};