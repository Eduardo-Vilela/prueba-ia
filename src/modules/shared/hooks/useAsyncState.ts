/**
 * Hook genérico para manejar estados asíncronos (API calls)
 * Maneja automáticamente: data, loading, error, execute
 * 
 * @example
 * const { data, loading, error, execute } = useAsyncState(getAllProducts);
 * 
 * useEffect(() => {
 *   execute();
 * }, []);
 */

import { useState, useCallback } from 'react';

export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  execute: (...args: any[]) => Promise<T | undefined>;
  reset: () => void;
}

export function useAsyncState<T>(
  asyncFunction: (...args: any[]) => Promise<T>
): AsyncState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(
    async (...args: any[]): Promise<T | undefined> => {
      try {
        setLoading(true);
        setError(null);
        
        const result = await asyncFunction(...args);
        
        setData(result);
        setLoading(false);
        
        return result;
      } catch (err: any) {
        const errorMessage = err.message || 'Error en la operación';
        setError(errorMessage);
        setLoading(false);
        console.error('❌ Error en useAsyncState:', err);
        
        return undefined;
      }
    },
    [asyncFunction]
  );

  const reset = useCallback(() => {
    setData(null);
    setLoading(false);
    setError(null);
  }, []);

  return {
    data,
    loading,
    error,
    execute,
    reset,
  };
}

