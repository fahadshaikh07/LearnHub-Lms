"use client";

import { createContext, useState, ReactNode, useEffect } from "react";

export const CartContext = createContext<any>(null);

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [cartItems, setCartItems] = useState<any[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error("Failed to parse cart from localStorage", error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (cartItems.length > 0 || localStorage.getItem("cart")) {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }
  }, [cartItems]);

  function addToCart(course: any) {
    setCartItems((prev: any[]) => {
      const exists = prev.find((item) => item._id === course._id);

      if (exists) return prev;
      return [...prev, course];
    });
  }

  function removeFromCart(courseId: string) {
    setCartItems((prev: any[]) => prev.filter((item) => item._id !== courseId));
  }

  function clearCart() {
    setCartItems([]);
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
