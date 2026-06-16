"use client";

import { createContext, useState, ReactNode, useEffect } from "react";

export const WishlistContext = createContext<any>(null);

interface WishlistProviderProps {
  children: ReactNode;
}

export function WishlistProvider({ children }: WishlistProviderProps) {
  const [wishlistItems, setWishlistItems] = useState<any[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("wishlist");
    if (saved) {
      try {
        setWishlistItems(JSON.parse(saved));
      } catch (error) {
        console.error("Failed to parse wishlist", error);
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (wishlistItems.length > 0 || localStorage.getItem("wishlist")) {
      localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
    }
  }, [wishlistItems]);

  function toggleWishlist(course: any) {
    setWishlistItems((prev) => {
      const exists = prev.find((item) => item._id === course._id);
      if (exists) {
        return prev.filter((item) => item._id !== course._id);
      }
      return [...prev, course];
    });
  }

  function removeFromWishlist(courseId: string) {
    setWishlistItems((prev) => prev.filter((item) => item._id !== courseId));
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        toggleWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}
