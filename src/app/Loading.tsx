export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="text-center">
        <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-purple-600 border-t-transparent"></div>

        <h2 className="mt-4 text-xl font-semibold text-gray-800">
          Loading LearnHub...
        </h2>

        <p className="mt-2 text-gray-500">
          Please wait while we prepare your content.
        </p>
      </div>
    </div>
  );
}
