"use client";

import { createContext, useState, ReactNode, useEffect } from "react";

export interface EnrolledCourse {
  _id: string;
  title: string;
  thumbnail: string;
  instructor: string;
  progress: number; // 0 to 100
  totalLessons: number;
  completedLessons: number;
}

interface LearningContextType {
  enrolledCourses: EnrolledCourse[];
  enrollInCourse: (course: any) => void;
  updateProgress: (courseId: string, progress: number) => void;
  isEnrolled: (courseId: string) => boolean;
}

export const LearningContext = createContext<LearningContextType | null>(null);

export function LearningProvider({ children }: { children: ReactNode }) {
  const [enrolledCourses, setEnrolledCourses] = useState<EnrolledCourse[]>([]);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("learning");
    if (saved) {
      try {
        setEnrolledCourses(JSON.parse(saved));
      } catch (error) {
        console.error("Failed to parse learning data", error);
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (enrolledCourses.length > 0 || localStorage.getItem("learning")) {
      localStorage.setItem("learning", JSON.stringify(enrolledCourses));
    }
  }, [enrolledCourses]);

  function enrollInCourse(course: any) {
    setEnrolledCourses((prev) => {
      const exists = prev.find((item) => item._id === course._id);
      if (exists) return prev;

      const newEnrollment: EnrolledCourse = {
        _id: course._id,
        title: course.title,
        thumbnail: course.thumbnail || course.image,
        instructor: course.instructor,
        progress: 0,
        totalLessons: 12, // Mock total lessons
        completedLessons: 0,
      };
      return [...prev, newEnrollment];
    });
  }

  function updateProgress(courseId: string, progress: number) {
    setEnrolledCourses((prev) =>
      prev.map((item) =>
        item._id === courseId ? { ...item, progress } : item
      )
    );
  }

  function isEnrolled(courseId: string) {
    return enrolledCourses.some((item) => item._id === courseId);
  }

  return (
    <LearningContext.Provider
      value={{
        enrolledCourses,
        enrollInCourse,
        updateProgress,
        isEnrolled,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}
