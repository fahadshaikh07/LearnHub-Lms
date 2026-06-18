export default function SearchLoading() {
  return (
    <div className="p-10 animate-pulse">
      <div className="mb-8 h-8 w-80 rounded bg-gray-300"></div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[...Array(8)].map((_, index) => (
          <div key={index} className="rounded-xl border bg-white p-4">
            <div className="mb-4 h-44 rounded bg-gray-300"></div>

            <div className="mb-3 h-5 rounded bg-gray-300"></div>

            <div className="mb-2 h-4 w-3/4 rounded bg-gray-200"></div>

            <div className="h-4 w-1/2 rounded bg-gray-200"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
