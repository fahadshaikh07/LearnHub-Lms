"use client";

import { useContext } from "react";
import { WishlistContext } from "@/src/context/WishlistContext";
import { CartContext } from "@/src/context/CartContext";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import CourseCard from "@/src/components/course/CourseCard";
import Link from "next/link";

export default function WishlistPage() {
  const { wishlistItems } = useContext(WishlistContext);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50">
        <div className="mx-auto max-w-7xl p-10">
          <h1 className="mb-8 text-4xl font-bold">My Wishlist</h1>

          {wishlistItems.length === 0 ? (
            <div className="bg-white p-12 rounded-xl shadow-sm text-center">
              <p className="text-xl text-gray-600 mb-6">Your wishlist is empty.</p>
              <Link href="/" className="bg-purple-600 text-white px-8 py-3 font-bold rounded hover:bg-purple-700 transition">
                Explore Courses
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {wishlistItems.map((course: any) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
