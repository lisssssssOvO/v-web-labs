import { create } from 'zustand';
import { Product } from '../data/product.types';
import { persist } from 'zustand/middleware';

interface LikedState {
  likes: Product[];
  addToLiked: (product: Product) => void;
  clearLiked: () => void;
}

export const useLikedStore = create<LikedState>()(
  persist(
    (set, get) => ({
      likes: [],

      addToLiked: (product) => {
        const likes = get().likes;
        const exists = likes.find(i => i.id === product.id);
        set({ likes: exists ? likes.filter(i => i.id !== product.id) : [...likes, product] });
      },

      clearLiked: () => set({ likes: [] }),
    }),
    {
      name: 'liked-storage',
    }
  )
);
