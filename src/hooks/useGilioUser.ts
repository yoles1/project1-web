import { useQuery } from '@tanstack/react-query';
import { getMe } from '../api/client';
import { isTokenValid, getUserId } from '../utils/storage';

export function useGilioUser() {
  const loggedIn = isTokenValid();

  const { data: user, isLoading } = useQuery({
    queryKey: ['me'],
    queryFn: getMe,
    enabled: loggedIn,
    staleTime: 1000 * 60 * 5,
    retry: false,
  });

  const isCreator = user?.role === 'creator' || user?.role === 'admin';
  const isAdmin   = user?.role === 'admin';

  return {
    user,
    userId: getUserId(),
    isLoggedIn: loggedIn,
    isCreator,
    isAdmin,
    isLoading: loggedIn && isLoading,
  };
}
