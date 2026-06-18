export default function LoadingCourse() {
  return (
    <div className="animate-pulse">
      {/* Hero Section */}
      <div className="bg-gray-900 px-10 py-12">
        <div className="mx-auto max-w-6xl grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="mb-4 h-10 w-3/4 rounded bg-gray-700"></div>

            <div className="mb-3 h-4 w-full rounded bg-gray-700"></div>
            <div className="mb-3 h-4 w-5/6 rounded bg-gray-700"></div>

            <div className="mt-6 h-4 w-40 rounded bg-gray-700"></div>
          </div>

          <div className="rounded-lg bg-white p-4">
            <div className="mb-4 h-48 rounded bg-gray-300"></div>

            <div className="mb-4 h-8 w-24 rounded bg-gray-300"></div>

            <div className="mb-3 h-12 rounded bg-gray-300"></div>

            <div className="h-12 rounded bg-gray-300"></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-10 py-12">
        <div className="mb-6 h-8 w-64 rounded bg-gray-300"></div>

        <div className="grid gap-3">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="h-5 rounded bg-gray-200"></div>
          ))}
        </div>
      </div>
    </div>
  );
}
