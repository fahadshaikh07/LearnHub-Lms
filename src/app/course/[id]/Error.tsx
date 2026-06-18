"use client";

export default function CourseError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-red-600">Failed to Load Course</h1>

      <p className="mt-3 text-gray-600">{error.message}</p>

      <button
        onClick={() => reset()}
        className="mt-6 rounded bg-purple-600 px-6 py-3 text-white"
      >
        Try Again
      </button>
    </div>
  );
}
