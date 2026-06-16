"use client";

import { useContext } from "react";
import { Course } from "@/src/types/course";
import { WishlistContext } from "@/src/context/WishlistContext";
import AddToCartButton from "./AddToCartButton";

interface Props {
  course: Course;
  preferLeft?: boolean;
}

export default function CoursePreview({ course, preferLeft = false }: Props) {
  const { wishlistItems, toggleWishlist } = useContext(WishlistContext);
  
  const isWishlisted = wishlistItems.some((item: any) => item._id === course._id);

  return (
    <div 
      className={`absolute top-0 z-50 hidden w-96 rounded-2xl border bg-white p-6 shadow-2xl lg:block ${
        preferLeft ? "right-full mr-4" : "left-full ml-4"
      }`}
    >
      <h3 className="text-xl font-bold">{course.title}</h3>

      <div className="mt-3 flex gap-2">
        {course.isBestseller && (
          <span className="rounded bg-yellow-400 px-2 py-1 text-xs font-semibold">
            Bestseller
          </span>
        )}

        {course.isPremium && (
          <span className="rounded bg-purple-500 px-2 py-1 text-xs font-semibold text-white">
            Premium
          </span>
        )}
      </div>

      <div className="mt-4 text-sm text-gray-600">
        {course.duration} • {course.level}
      </div>

      <p className="mt-4 text-sm text-gray-700 line-clamp-3">{course.description}</p>

      <ul className="mt-4 space-y-2 text-sm">
        {course.learningOutcomes?.slice(0, 3).map((item, index) => (
          <li key={index} className="flex gap-2">
            <span className="text-green-600">✓</span>
            <span className="line-clamp-1">{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex gap-3">
        <div className="flex-1">
          <AddToCartButton course={course} />
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(course);
          }}
          className={`rounded-lg border px-4 py-3 text-2xl transition ${
            isWishlisted ? "bg-red-50 border-red-200" : "hover:bg-gray-50"
          }`}
          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          {isWishlisted ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}
