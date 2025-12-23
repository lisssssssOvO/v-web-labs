import { createContext, ReactNode, useContext } from 'react';
import { useLikedStore } from '../store/liked.store';

export const LikedContext = createContext(useLikedStore);

export const LikedProvider = ({ children }: { children: ReactNode }) => {
  return <LikedContext.Provider value={useLikedStore}>{children}</LikedContext.Provider>;
};

export const useLiked = () => useContext(LikedContext)();
