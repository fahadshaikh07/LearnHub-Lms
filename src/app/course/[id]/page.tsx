import type { Metadata } from "next";
import { connectDB } from "@/src/lib/mongodb";
import Course from "@/src/models/Course";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import Image from "next/image";
import { notFound } from "next/navigation";
import AddToCartButton from "@/src/components/course/AddToCartButton";
import EnrollButton from "@/src/components/course/EnrollButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  await connectDB();

  const course = await Course.findById(id).lean();

  if (!course) {
    return {
      title: "Course Not Found | LearnHub",
      description: "The requested course could not be found.",
    };
  }

  const typedCourse = JSON.parse(JSON.stringify(course));

  return {
    title: `${typedCourse.title} | LearnHub`,

    description: typedCourse.description,

    keywords: [
      typedCourse.category,
      typedCourse.level,
      typedCourse.instructor,
      "online course",
      "LearnHub",
    ],
  };
}
export default async function CourseDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;

  await connectDB();
  const course = await Course.findById(id).lean();

  if (!course) {
    notFound();
  }

  const typedCourse = JSON.parse(JSON.stringify(course));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section for Course */}
        <div className="bg-gray-900 text-white py-12 px-10">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h1 className="text-4xl font-bold mb-4">{typedCourse.title}</h1>
              <p className="text-lg mb-6 text-gray-300">
                {typedCourse.description}
              </p>

              <div className="flex items-center gap-4 mb-4">
                <span className="bg-yellow-400 text-black px-2 py-1 rounded text-sm font-bold">
                  {typedCourse.isBestseller ? "Bestseller" : "Top Rated"}
                </span>
                <span className="text-yellow-400 font-bold">
                  ⭐ {typedCourse.rating}
                </span>
                <span className="text-gray-400">
                  ({typedCourse.students.toLocaleString()} students)
                </span>
              </div>

              <p className="text-sm">
                Created by{" "}
                <span className="text-blue-400 underline cursor-pointer">
                  {typedCourse.instructor}
                </span>
              </p>
              <p className="text-sm mt-2 text-gray-400">
                Last updated{" "}
                {new Date(typedCourse.updatedAt).toLocaleDateString()}
              </p>
            </div>

            <div className="bg-white text-black p-1 rounded-lg shadow-xl h-fit sticky top-24">
              <div className="relative h-48 w-full mb-4">
                <Image
                  src={typedCourse.thumbnail}
                  alt={typedCourse.title}
                  fill
                  className="object-cover rounded-t-lg"
                />
              </div>
              <div className="p-6">
                <p className="text-3xl font-bold mb-4">₹{typedCourse.price}</p>
                <AddToCartButton course={typedCourse} />
                <EnrollButton course={typedCourse} />
                <p className="text-xs text-center mt-4 text-gray-500">
                  30-Day Money-Back Guarantee
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-6xl mx-auto px-10 py-12">
          <div className="md:w-2/3">
            <div className="border p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-bold mb-4">What you will learn</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {typedCourse.learningOutcomes.map(
                  (outcome: string, i: number) => (
                    <li key={i} className="flex gap-3 text-sm">
                      <span className="text-green-600 font-bold">✓</span>
                      <span>{outcome}</span>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <h2 className="text-2xl font-bold mb-4">Course Content</h2>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 mb-4">
                {typedCourse.duration} of on-demand video content
              </p>
              {/* Placeholder for curriculum */}
              <div className="border rounded divide-y">
                <div className="p-4 bg-gray-50 font-bold flex justify-between">
                  <span>Section 1: Introduction</span>
                  <span>3 lectures • 15min</span>
                </div>
                <div className="p-4 bg-gray-50 font-bold flex justify-between">
                  <span>Section 2: Core Concepts</span>
                  <span>10 lectures • 2h 30min</span>
                </div>
                <div className="p-4 bg-gray-50 font-bold flex justify-between">
                  <span>Section 3: Advanced Topics</span>
                  <span>8 lectures • 4h</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
