import { useState, useCallback } from 'react';
import {
  getUserId,
  setUserId as storageSetUserId,
  clearUserId as storageClearUserId,
} from '../utils/storage';

export function useCurrentUser() {
  const [userId, setUserIdState] = useState<string | null>(() => getUserId());

  const setUserId = useCallback((id: string) => {
    storageSetUserId(id);
    setUserIdState(id);
  }, []);

  const clearUserId = useCallback(() => {
    storageClearUserId();
    setUserIdState(null);
  }, []);

  return {
    userId,
    setUserId,
    clearUserId,
    isLoggedIn: userId !== null,
  };
}
