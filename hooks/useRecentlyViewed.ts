"use client";
import { useLocalStorage } from "./useLocalStorage";
import { Product } from "@/types";

export function useRecentlyViewed() {
  const [viewed, setViewed] = useLocalStorage<Product[]>("recently-viewed", []);

  const addProduct = (product: Product) => {
    setViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 8);
    });
  };

  return { viewed, addProduct };
}
