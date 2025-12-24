'use client';

import React, { createContext, useState, useContext, ReactNode, useEffect, useCallback } from 'react';
import api from '@/lib/api';

interface CartItem {
  menuItemId: string;
  name: string; // Added for frontend display
  price: number; // Added for frontend display
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: { menuItemId: string; name: string; price: number; quantity?: number }) => Promise<void>;
  updateCartItemQuantity: (menuItemId: string, quantity: number) => Promise<void>;
  removeFromCart: (menuItemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  loading: boolean;
  error: string | null;
  totalItems: number;
  totalAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCart = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/cart');
      // Assuming the backend returns cart items with name and price for convenience
      // If not, we'd need to fetch menu item details separately or adjust backend
      setCart(response.data.items.map((item: any) => ({
        menuItemId: item.menuItemId,
        name: item.name || 'Unknown Item', // Placeholder if backend doesn't send name
        price: item.price || 0, // Placeholder if backend doesn't send price
        quantity: item.quantity,
      })));
    } catch (err: any) {
      console.error("Failed to fetch cart:", err);
      setError(err.response?.data?.error || 'Failed to load cart');
      setCart([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      fetchCart();
    } else {
      setLoading(false);
    }
  }, [fetchCart]);

  const addToCart = async (item: { menuItemId: string; name: string; price: number; quantity?: number }) => {
    setError(null);
    try {
      const response = await api.post('/cart', { menuItemId: item.menuItemId, quantity: item.quantity || 1 });
      // Update frontend cart based on backend response
      setCart(response.data.items.map((cartItem: any) => ({
        menuItemId: cartItem.menuItemId,
        name: cartItem.name || item.name, // Use provided name if not from backend
        price: cartItem.price || item.price, // Use provided price if not from backend
        quantity: cartItem.quantity,
      })));
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to add item to cart');
      throw err; // Re-throw to allow component to handle
    }
  };

  const updateCartItemQuantity = async (menuItemId: string, quantity: number) => {
    setError(null);
    try {
      const response = await api.put('/cart', { menuItemId, quantity });
      setCart(response.data.items.map((item: any) => ({
        menuItemId: item.menuItemId,
        name: item.name || 'Unknown Item',
        price: item.price || 0,
        quantity: item.quantity,
      })));
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to update cart item quantity');
      throw err;
    }
  };

  const removeFromCart = async (menuItemId: string) => {
    setError(null);
    try {
      const response = await api.delete('/cart', { data: { menuItemId } });
      setCart(response.data.items.map((item: any) => ({
        menuItemId: item.menuItemId,
        name: item.name || 'Unknown Item',
        price: item.price || 0,
        quantity: item.quantity,
      })));
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to remove item from cart');
      throw err;
    }
  };

  const clearCart = async () => {
    setError(null);
    try {
      await api.delete('/cart/clear');
      setCart([]);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to clear cart');
      throw err;
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateCartItemQuantity,
        removeFromCart,
        clearCart,
        loading,
        error,
        totalItems,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

