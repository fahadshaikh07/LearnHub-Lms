import CourseCard from "./CourseCard";
import { Course } from "@/src/types/course";

interface CourseSectionProps {
  title: string;
  courses: Course[];
}
export default function CourseSection({ title, courses }: CourseSectionProps) {
  return (
    <section className="w-full px-10 py-12">
      <h2 className="mb-8 text-4xl font-bold">{title}</h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {courses.map((course, index) => (
          <CourseCard key={course._id} course={course} index={index} />
        ))}
      </div>
    </section>
  );
}
