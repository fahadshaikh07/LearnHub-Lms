"use client";
import { useContext, useState } from "react";
import { CartContext } from "@/src/context/CartContext";
import { WishlistContext } from "@/src/context/WishlistContext";
import { AuthContext } from "@/src/context/AuthContext";
import SearchBar from "./SearchBar";
import CategoryMenu from "./CategoryMenu";
import Link from "next/link";

import { Bell, Heart, ShoppingCart, UserCircle, X } from "lucide-react";

export default function Navbar() {
  const { cartItems } = useContext(CartContext);
  const { wishlistItems } = useContext(WishlistContext);
  const auth = useContext(AuthContext);
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="flex items-center gap-6 px-6 py-4">
        <Link href="/">
          <h1 className="text-2xl font-bold text-blue-600">LearnHub</h1>
        </Link>

        <button className="hidden md:block hover:text-blue-600 transition">Browse Courses</button>

        <SearchBar />

        <div className="hidden items-center gap-6 lg:flex">
          <Link href="/instructor" className="cursor-pointer hover:text-blue-600 transition">
            Become Instructor
          </Link>

          <Link href="/learning" className="cursor-pointer hover:text-blue-600 transition">My Learning</Link>

          <Link href="/wishlist" className="relative cursor-pointer hover:text-blue-600 transition">
            <Heart size={20} />
            {wishlistItems.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <Link href="/cart" className="relative cursor-pointer hover:text-blue-600 transition">
            <ShoppingCart size={20} />

            {cartItems.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                {cartItems.length}
              </span>
            )}
          </Link>

          <div className="relative">
            <Bell 
              size={20} 
              className="cursor-pointer hover:text-blue-600 transition" 
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowUserMenu(false);
              }}
            />
            {showNotifications && (
              <div className="absolute right-0 mt-4 w-80 rounded-lg border bg-white p-4 shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold">Notifications</h3>
                  <X size={16} className="cursor-pointer" onClick={() => setShowNotifications(false)} />
                </div>
                <div className="space-y-3">
                  <div className="p-2 hover:bg-gray-50 rounded cursor-pointer border-l-4 border-blue-500">
                    <p className="text-sm font-semibold">Welcome to LearnHub!</p>
                    <p className="text-xs text-gray-500">Explore our new Next.js courses.</p>
                  </div>
                  <div className="p-2 hover:bg-gray-50 rounded cursor-pointer border-l-4 border-purple-500">
                    <p className="text-sm font-semibold">Special Offer</p>
                    <p className="text-xs text-gray-500">Get 50% off on all Design courses.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <UserCircle 
              size={28} 
              className="cursor-pointer hover:text-blue-600 transition" 
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowNotifications(false);
              }}
            />
            {showUserMenu && (
              <div className="absolute right-0 mt-4 w-64 rounded-lg border bg-white py-2 shadow-xl overflow-hidden">
                {auth?.isLoggedIn ? (
                  <>
                    <div className="px-4 py-3 border-b mb-1 bg-gray-50">
                      <p className="font-bold text-gray-900">{auth.user?.name}</p>
                      <p className="text-xs text-gray-500 truncate">{auth.user?.email}</p>
                    </div>
                    <Link href="/profile" className="block px-4 py-2 text-sm hover:bg-blue-50 transition" onClick={() => setShowUserMenu(false)}>Account Settings</Link>
                    <Link href="/learning" className="block px-4 py-2 text-sm hover:bg-blue-50 transition" onClick={() => setShowUserMenu(false)}>My Learning</Link>
                    <div className="border-t mt-1 pt-1">
                       <button 
                        onClick={() => {
                          auth.logout();
                          setShowUserMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
                       >
                         Sign Out
                       </button>
                    </div>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="block px-4 py-2 text-sm font-medium hover:bg-blue-50 transition" onClick={() => setShowUserMenu(false)}>Log In</Link>
                    <Link href="/signup" className="block px-4 py-2 text-sm font-medium hover:bg-blue-50 transition" onClick={() => setShowUserMenu(false)}>Sign Up</Link>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <CategoryMenu />
    </header>
  );
}
