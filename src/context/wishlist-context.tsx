'use client';

import { createContext, useContext, useReducer, useEffect, useCallback, type ReactNode } from 'react';
import type { Product } from '@/types';

interface WishlistState {
  items: Product[];
}

type WishlistAction =
  | { type: 'ADD'; product: Product }
  | { type: 'REMOVE'; productId: string }
  | { type: 'LOAD'; items: Product[] };

interface WishlistContextType extends WishlistState {
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  wishlistCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

function wishlistReducer(state: WishlistState, action: WishlistAction): WishlistState {
  switch (action.type) {
    case 'ADD': {
      if (state.items.find((i) => i.id === action.product.id)) return state;
      return { items: [...state.items, action.product] };
    }
    case 'REMOVE':
      return { items: state.items.filter((i) => i.id !== action.productId) };
    case 'LOAD':
      return { items: action.items };
    default:
      return state;
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(wishlistReducer, { items: [] });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('tech-smart-wishlist');
      if (saved) dispatch({ type: 'LOAD', items: JSON.parse(saved) });
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('tech-smart-wishlist', JSON.stringify(state.items));
    } catch { /* ignore */ }
  }, [state.items]);

  const addToWishlist = useCallback((product: Product) => dispatch({ type: 'ADD', product }), []);
  const removeFromWishlist = useCallback((productId: string) => dispatch({ type: 'REMOVE', productId }), []);
  const isInWishlist = useCallback((productId: string) => state.items.some((i) => i.id === productId), [state.items]);

  return (
    <WishlistContext.Provider
      value={{ ...state, addToWishlist, removeFromWishlist, isInWishlist, wishlistCount: state.items.length }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
