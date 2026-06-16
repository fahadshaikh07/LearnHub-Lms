"use client";

import { useContext } from "react";
import { CartContext } from "@/src/context/CartContext";
import { Course } from "@/src/types/course";

export default function AddToCartButton({ course }: { course: Course }) {
  const { addToCart, cartItems } = useContext(CartContext);
  
  const isInCart = cartItems.some((item: any) => item._id === course._id);

  return (
    <button
      onClick={() => !isInCart && addToCart(course)}
      disabled={isInCart}
      className={`w-full py-3 font-bold text-white transition ${
        isInCart ? "bg-green-600 cursor-default" : "bg-purple-600 hover:bg-purple-700"
      }`}
    >
      {isInCart ? "In Cart" : "Add to Cart"}
    </button>
  );
}
