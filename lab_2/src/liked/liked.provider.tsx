import { useState, useEffect, ReactNode } from "react";
import { LikedContext, LikedItem } from "./liked.context";
import { Product } from "../data/product.types";

interface LikedProviderProps {
  children: ReactNode;
}

export const LikedProvider = ({ children }: LikedProviderProps) => {
  const [likes, setLikes] = useState<LikedItem[]>(() => {
    const saved = localStorage.getItem("liked");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("liked", JSON.stringify(likes));
  }, [likes]);

  const addToLiked = (product: Product) => {
    setLikes(prev =>
      prev.find(i => i.id === product.id)
        ? prev.filter(i => i.id !== product.id)
        : [...prev, product]
    );
  };

  const clearLiked = () => setLikes([]);

  return (
    <LikedContext.Provider value={{ likes, addToLiked, clearLiked }}>
      {children}
    </LikedContext.Provider>
  );
};
