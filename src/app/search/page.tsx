import { connectDB } from "@/src/lib/mongodb";
import Course from "@/src/models/Course";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import CourseSection from "@/src/components/course/CourseSection";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q: string };
}) {
  const query = (await searchParams).q || "";
  
  await connectDB();
  
  // Search in title, description, or instructor
  const courses = await Course.find({
    $or: [
      { title: { $regex: query, $options: "i" } },
      { description: { $regex: query, $options: "i" } },
      { instructor: { $regex: query, $options: "i" } },
      { category: { $regex: query, $options: "i" } },
    ],
  }).lean();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="px-10 py-8">
          <h1 className="text-2xl font-bold">
            {courses.length} results for "{query}"
          </h1>
        </div>
        
        {courses.length > 0 ? (
          <CourseSection title="" courses={JSON.parse(JSON.stringify(courses))} />
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-xl text-gray-600">No courses found matching your search.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
