import { connectDB } from "@/src/lib/mongodb";
import Course from "@/src/models/Course";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import CourseSection from "@/src/components/course/CourseSection";

export default async function CategoryPage({
  params,
}: {
  params: { name: string };
}) {
  const { name } = await params;
  const decodedName = decodeURIComponent(name);
  
  await connectDB();
  
  const courses = await Course.find({
    category: { $regex: new RegExp(`^${decodedName}$`, "i") },
  }).lean();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="px-10 py-8 bg-gray-50 border-b">
          <h1 className="text-3xl font-bold">
            {decodedName} Courses
          </h1>
          <p className="mt-2 text-gray-600">Explore the best courses in {decodedName}</p>
        </div>
        
        {courses.length > 0 ? (
          <CourseSection title="" courses={JSON.parse(JSON.stringify(courses))} />
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-xl text-gray-600">No courses found in this category yet.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
