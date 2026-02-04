import { create } from "zustand";

export const useChartStore = create((set) => ({
  barCount: 0,
  setBarCount: (count) => set({ barCount: Math.max(0, parseInt(count) || 0) }),
}));
