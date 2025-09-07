
import { useState, useCallback } from 'react';

type GeminiExecutor<T, P> = (params: P) => Promise<T>;

interface UseGeminiReturn<T, P> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  execute: (params: P) => Promise<void>;
  clear: () => void;
}

export const useGemini = <T, P>(executor: GeminiExecutor<T, P>): UseGeminiReturn<T, P> => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async (params: P) => {
    setIsLoading(true);
    setError(null);
    setData(null);
    try {
      const result = await executor(params);
      setData(result);
    } catch (e: any) {
      console.error("Gemini execution error:", e);
      setError(e.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [executor]);
  
  const clear = useCallback(() => {
    setData(null);
    setError(null);
    setIsLoading(false);
  }, []);

  return { data, isLoading, error, execute, clear };
};
