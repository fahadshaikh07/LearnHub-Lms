"use client";

import { useContext } from "react";
import { CartContext } from "@/src/context/CartContext";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";

export default function CartPage() {
  const { cartItems, removeFromCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce((acc: number, item: any) => acc + item.price, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50">
        <div className="mx-auto max-w-6xl p-10">
          <h1 className="mb-8 text-4xl font-bold">Shopping Cart</h1>

          {cartItems.length === 0 ? (
            <div className="bg-white p-12 rounded-xl shadow-sm text-center">
              <p className="text-xl text-gray-600 mb-6">Your cart is empty.</p>
              <Link href="/" className="bg-purple-600 text-white px-8 py-3 font-bold rounded hover:bg-purple-700 transition">
                Keep Shopping
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <p className="font-bold text-lg">{cartItems.length} Courses in Cart</p>
                {cartItems.map((course: any) => (
                  <div key={course._id} className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border group relative">
                    <div className="relative h-24 w-40 flex-shrink-0">
                      <Image 
                        src={course.thumbnail} 
                        alt={course.title} 
                        fill 
                        className="object-cover rounded-md"
                      />
                    </div>
                    <div className="flex-grow">
                      <Link href={`/course/${course._id}`}>
                        <h2 className="text-lg font-bold hover:text-purple-600 transition line-clamp-2">{course.title}</h2>
                      </Link>
                      <p className="text-sm text-gray-600 mt-1">By {course.instructor}</p>
                      <div className="flex items-center gap-2 mt-2">
                         <span className="text-yellow-600 font-bold text-sm">⭐ {course.rating}</span>
                         <span className="text-gray-400 text-xs">({course.students.toLocaleString()} students)</span>
                      </div>
                    </div>
                    <div className="text-right flex flex-col justify-between items-end">
                      <p className="font-bold text-xl text-blue-600">₹{course.price}</p>
                      <button 
                        onClick={() => removeFromCart(course._id)}
                        className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50"
                        title="Remove"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-xl shadow-sm border sticky top-24">
                  <h2 className="text-gray-600 font-bold mb-4 uppercase text-sm tracking-wider">Total:</h2>
                  <p className="text-4xl font-bold mb-6">₹{totalPrice}</p>
                  <button className="w-full bg-purple-600 text-white py-4 font-bold rounded hover:bg-purple-700 transition mb-4">
                    Checkout
                  </button>
                  <div className="border-t pt-4">
                    <p className="text-sm font-bold mb-2">Promotions</p>
                    <div className="flex gap-2">
                       <input 
                        type="text" 
                        placeholder="Enter Coupon" 
                        className="border px-3 py-2 flex-grow text-sm outline-none focus:border-purple-600"
                       />
                       <button className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">Apply</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
