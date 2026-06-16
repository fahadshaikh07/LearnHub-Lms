import Navbar from "../components/layout/Navbar";
import Features from "../components/home/Features";
import Footer from "../components/layout/Footer";
import CourseSection from "../components/course/CourseSection";
import Course from "@/src/models/Course";
import { connectDB } from "@/src/lib/mongodb";

export default async function Home() {
  await connectDB();

  const allCourses = await Course.find().lean();
  const bestsellerCourses = await Course.find({ isBestseller: true })
    .limit(4)
    .lean();
  const premiumCourses = await Course.find({ isPremium: true }).limit(4).lean();

  return (
    <>
      <Navbar />

      <div className="space-y-8">
        <CourseSection
          title="Bestseller Courses"
          courses={JSON.parse(JSON.stringify(bestsellerCourses))}
        />

        <CourseSection
          title="Premium Courses"
          courses={JSON.parse(JSON.stringify(premiumCourses))}
        />

        <CourseSection
          title="All Courses"
          courses={JSON.parse(JSON.stringify(allCourses))}
        />
      </div>

      <Features />

      <Footer />
    </>
  );
}
