import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export function useBatchGeneration() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: {
      prompt: string;
      modelKey: string;
      count: number;
      width?: number;
      height?: number;
      quality?: string;
    }) => {
      const response = await axios.post('/api/generations/batch', input);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['generations'] });
    },
  });
}
