"use client";

import { useContext } from "react";
import { LearningContext, EnrolledCourse } from "@/src/context/LearningContext";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { PlayCircle } from "lucide-react";

export default function MyLearningPage() {
  const learning = useContext(LearningContext);
  const enrolledCourses = learning?.enrolledCourses || [];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50">
        <div className="bg-gray-900 text-white py-12 px-10">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">My Learning</h1>
            <div className="flex gap-8 border-b border-gray-700 pb-1 mt-8 text-sm font-bold">
              <p className="border-b-4 border-white pb-3 cursor-pointer">All Courses</p>
              <p className="text-gray-400 hover:text-white pb-3 cursor-pointer transition">My Lists</p>
              <p className="text-gray-400 hover:text-white pb-3 cursor-pointer transition">Wishlist</p>
              <p className="text-gray-400 hover:text-white pb-3 cursor-pointer transition">Archived</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-10">
          {enrolledCourses.length === 0 ? (
            <div className="bg-white p-12 rounded-xl shadow-sm text-center">
              <p className="text-xl text-gray-600 mb-6">You haven't enrolled in any courses yet.</p>
              <Link href="/" className="bg-purple-600 text-white px-8 py-3 font-bold rounded hover:bg-purple-700 transition">
                Start Learning Now
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {enrolledCourses.map((course: EnrolledCourse) => (
                <div key={course._id} className="bg-white rounded-xl shadow-sm border overflow-hidden group">
                  <div className="relative h-40">
                    <Image 
                      src={course.thumbnail} 
                      alt={course.title} 
                      fill 
                      className="object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                       <PlayCircle size={48} className="text-white" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h2 className="font-bold text-sm line-clamp-2 mb-1 h-10">{course.title}</h2>
                    <p className="text-xs text-gray-500 mb-4">{course.instructor}</p>
                    
                    <div className="w-full bg-gray-200 h-1 rounded-full mb-2">
                      <div 
                        className="bg-purple-600 h-1 rounded-full transition-all duration-500" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                    
                    <div className="flex justify-between items-center text-[10px] font-bold text-gray-600 uppercase">
                       <span>{course.progress}% Complete</span>
                       {course.progress === 100 ? (
                         <span className="text-green-600">Finished</span>
                       ) : (
                         <span className="text-purple-600">Continue</span>
                       ) }
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
