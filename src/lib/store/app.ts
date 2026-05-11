import { create } from 'zustand';
import { Plan } from '@prisma/client';

interface User {
  id: string;
  email: string;
  name: string | null;
  avatar: string | null;
  credits: number;
  subscription?: {
    plan: Plan;
    monthlyCredits: number;
  };
}

interface AppStore {
  user: User | null;
  setUser: (user: User | null) => void;
  credits: number;
  setCredits: (credits: number) => void;
  deductCredits: (amount: number) => void;
  addCredits: (amount: number) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  credits: 0,
  setCredits: (credits) => set({ credits }),
  deductCredits: (amount) => set((state) => ({ credits: state.credits - amount })),
  addCredits: (amount) => set((state) => ({ credits: state.credits + amount })),
}));
