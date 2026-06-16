export interface Course {
  id: number;
  title: string;
  instructor: string;
  rating: number;
  students: number;
  price: number;
  image: string;
}

export const courses: Course[] = [
  {
    id: 1,
    title: "Complete Python Bootcamp",
    instructor: "Jose Portilla",
    rating: 4.8,
    students: 500000,
    price: 499,
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800",
  },
  {
    id: 2,
    title: "React From Scratch",
    instructor: "John Doe",
    rating: 4.7,
    students: 210000,
    price: 699,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
  },
  {
    id: 3,
    title: "Next.js Mastery",
    instructor: "Maximilian",
    rating: 4.9,
    students: 180000,
    price: 999,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
  },
  {
    id: 4,
    title: "Node.js Backend Development",
    instructor: "Andrew Mead",
    rating: 4.8,
    students: 150000,
    price: 799,
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800",
  },
];
