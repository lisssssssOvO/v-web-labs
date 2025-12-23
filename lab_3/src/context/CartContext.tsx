import { createContext, ReactNode, useContext } from 'react';
import { useCartStore } from '../store/cart.store';

export const CartContext = createContext(useCartStore);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  return <CartContext.Provider value={useCartStore}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext)();
