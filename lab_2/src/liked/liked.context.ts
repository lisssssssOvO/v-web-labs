import { createContext } from "react";
import { Product } from "../data/product.types";

export type LikedItem = Product;

export interface LikedContextType {
  likes: LikedItem[];
  addToLiked: (product: Product) => void;
  clearLiked: () => void;
}

export const LikedContext = createContext<LikedContextType>({
  likes: [],
  addToLiked: () => {},
  clearLiked: () => {},
});
