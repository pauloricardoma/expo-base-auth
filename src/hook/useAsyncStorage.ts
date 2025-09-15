import * as SecureStore from 'expo-secure-store';
import { useCallback } from 'react';

export const useAsyncStorage = () => {
  const setItem = useCallback(async <T>(key: string, value: T) => {
    await SecureStore.setItemAsync(key, JSON.stringify(value));
  }, [])

  const getItem = useCallback(async <T>(key: string): Promise<T | null> => {
    const item =await SecureStore.getItemAsync(key);
    return item ? JSON.parse(item) : null;
  }, [])

  const removeItem = useCallback(async (key: string) => {
    await SecureStore.deleteItemAsync(key);
  }, [])

  return { setItem, getItem, removeItem };
}