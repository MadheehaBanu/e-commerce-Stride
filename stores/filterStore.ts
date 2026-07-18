import { create } from "zustand";
import { FilterState } from "@/types";

interface FilterStore extends FilterState {
  setCategories: (categories: string[]) => void;
  setPriceRange: (range: [number, number]) => void;
  setColors: (colors: string[]) => void;
  setSizes: (sizes: string[]) => void;
  setMinRating: (rating: number) => void;
  setSortBy: (sort: string) => void;
  clearAll: () => void;
}

const defaultState: FilterState = {
  categories: [],
  priceRange: [0, 500],
  colors: [],
  sizes: [],
  minRating: 0,
  sortBy: "featured",
};

export const useFilterStore = create<FilterStore>((set) => ({
  ...defaultState,
  setCategories: (categories) => set({ categories }),
  setPriceRange: (priceRange) => set({ priceRange }),
  setColors: (colors) => set({ colors }),
  setSizes: (sizes) => set({ sizes }),
  setMinRating: (minRating) => set({ minRating }),
  setSortBy: (sortBy) => set({ sortBy }),
  clearAll: () => set(defaultState),
}));
