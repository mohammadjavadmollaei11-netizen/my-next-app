"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface CounterState {
	count: number;
	hasHydrated: boolean;
	increment: () => void;
	decrement: () => void;
	reset: () => void;
	setHasHydrated: (state: boolean) => void;
}

export const useCounterStore = create<CounterState>()(
	persist(
		(set) => ({
			count: 0,
			hasHydrated: false,
			increment: () => set((state) => ({ count: state.count + 1 })),
			decrement: () => set((state) => ({ count: state.count - 1 })),
			reset: () => set({ count: 0 }),
			setHasHydrated: (state) => set({ hasHydrated: state }),
		}),
		{
			name: "counter-storage",
			storage: createJSONStorage(() => localStorage),
			onRehydrateStorage: () => (state) => {
				state?.setHasHydrated(true);
			},
		},
	),
);
