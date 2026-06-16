"use client";

import { useContext } from "react";
import { LearningContext } from "@/src/context/LearningContext";
import { useRouter } from "next/navigation";

export default function EnrollButton({ course }: { course: any }) {
  const learning = useContext(LearningContext);
  const router = useRouter();
  
  const isEnrolled = learning?.isEnrolled(course._id);

  const handleEnroll = () => {
    if (isEnrolled) {
      router.push("/learning");
    } else {
      learning?.enrollInCourse(course);
      router.push("/learning");
    }
  };

  return (
    <button
      onClick={handleEnroll}
      className={`w-full mt-3 py-3 font-bold transition border ${
        isEnrolled 
          ? "border-purple-600 text-purple-600 hover:bg-purple-50" 
          : "border-black text-black hover:bg-gray-100"
      }`}
    >
      {isEnrolled ? "Go to Course" : "Buy Now"}
    </button>
  );
}
