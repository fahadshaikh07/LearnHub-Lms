"use client";
import { useState } from "react";
import CoursePreview from "./CoursePreview";
import Image from "next/image";
import Link from "next/link";
import { Course } from "@/src/types/course";
type CourseCardProps = {
  course: Course;
  index?: number;
};

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  const [showPreview, setShowPreview] = useState(false);

  // Simple logic to determine if preview should show on the left or right
  // On large screens (4 cols), 3rd and 4th cards in a row show preview on left
  const isRightSide = (index + 1) % 4 === 0 || (index + 1) % 4 === 3;
  
  return (
    <div
      className={`relative flex h-[420px] flex-col rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl ${
        showPreview ? "z-50" : "z-0"
      }`}
      onMouseEnter={() => setShowPreview(true)}
      onMouseLeave={() => setShowPreview(false)}
    >
      <Link href={`/course/${course._id}`} className="flex h-full flex-col">
        <div className="relative h-52">
          <Image
            src={course.thumbnail}
            alt={course.title}
            fill
            className="rounded-t-2xl object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="min-h-[56px] line-clamp-2 text-lg font-bold">
            {course.title}
          </h3>

          <p className="mt-2 text-sm text-gray-600">{course.instructor}</p>

          <div className="mt-3 flex items-center gap-2">
            <span className="font-semibold text-yellow-500">
              ⭐ {course.rating}
            </span>

            <span className="text-sm text-gray-500">
              ({course.students.toLocaleString()} students)
            </span>
          </div>

          <p className="mt-auto pt-4 text-xl font-bold text-blue-600">
            ₹{course.price}
          </p>
        </div>
      </Link>
      {showPreview && <CoursePreview course={course} preferLeft={isRightSide} />}
    </div>
  );
}
