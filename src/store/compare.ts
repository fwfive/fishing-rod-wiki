import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CompareState {
  ids: string[];
  add: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      ids: [],
      add: (id) => {
        const { ids } = get();
        if (ids.length >= 4 || ids.includes(id)) return;
        set({ ids: [...ids, id] });
      },
      remove: (id) => set({ ids: get().ids.filter((i) => i !== id) }),
      clear: () => set({ ids: [] }),
      has: (id) => get().ids.includes(id),
    }),
    { name: "rod-compare" }
  )
);
