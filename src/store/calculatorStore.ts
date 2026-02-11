import { create } from "zustand";

interface CalculatorState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export const useCalculatorStore = create<CalculatorState>((set) => ({
  count: 0,
  increment: () => set((s) => ({ count: s.count + 1 })),
  decrement: () => set((s) => ({ count: s.count - 1 })),
  reset: () => set({ count: 0 }),
}));
