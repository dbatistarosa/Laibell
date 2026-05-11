import { useState, useCallback } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { GenerateImageInput } from '@/lib/validators';

export function useGenerateImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: GenerateImageInput) => {
      const response = await axios.post('/api/generations', input);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['generations'] });
    },
  });
}

export function useGenerations() {
  return useQuery({
    queryKey: ['generations'],
    queryFn: async () => {
      const response = await axios.get('/api/generations');
      return response.data;
    },
  });
}
