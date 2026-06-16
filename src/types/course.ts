export interface Course {
  _id: string;

  title: string;
  description: string;
  instructor: string;
  thumbnail: string;

  price: number;
  rating: number;
  students: number;

  category: string;

  duration: string;
  level: string;

  isPremium: boolean;
  isBestseller: boolean;

  learningOutcomes: string[];
}
