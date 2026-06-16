import mongoose, { Schema, model, models } from "mongoose";

const CourseSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    instructor: {
      type: String,
      required: true,
    },

    thumbnail: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
      default: 0,
    },

    rating: {
      type: Number,
      default: 0,
    },

    students: {
      type: Number,
      default: 0,
    },

    category: {
      type: String,
      required: true,
    },
    duration: {
      type: String,
      default: "10 Hours",
    },

    level: {
      type: String,
      default: "Beginner",
    },

    isPremium: {
      type: Boolean,
      default: false,
    },

    isBestseller: {
      type: Boolean,
      default: false,
    },

    learningOutcomes: {
      type: [String],
      default: [],
    },  
  },
  {
    timestamps: true,
  },
);

const Course = models.Course || model("Course", CourseSchema);

export default Course;
