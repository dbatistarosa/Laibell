import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useAppStore } from '@/lib/store/app';

export function useUser() {
  const { data: user, isLoading } = useQuery({
    queryKey: ['user', 'me'],
    queryFn: async () => {
      const response = await axios.get('/api/user/me');
      return response.data;
    },
    retry: false,
  });

  const setUser = useAppStore((state) => state.setUser);
  const setCredits = useAppStore((state) => state.setCredits);

  useEffect(() => {
    if (user) {
      setUser(user);
      setCredits(user.credits);
    }
  }, [user, setUser, setCredits]);

  return { user, isLoading };
}
