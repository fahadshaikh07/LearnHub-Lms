import Link from "next/link";

const categories = [
  "Web Development",
  "Business",
  "Finance",
  "IT & Software",
  "Design",
  "Marketing",
  "Data Science",
  "Backend",
];

export default function CategoryMenu() {
  return (
    <div className="flex items-center justify-center gap-8 border-t border-gray-200 py-3 text-sm">
      {categories.map((category) => (
        <Link 
          key={category} 
          href={`/category/${encodeURIComponent(category)}`}
          className="cursor-pointer hover:text-blue-600"
        >
          {category}
        </Link>
      ))}
    </div>
  );
}
