"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
          <h1 className="text-5xl font-bold text-red-600">Application Error</h1>

          <p className="mt-4 text-gray-600">Something went seriously wrong.</p>

          <p className="mt-2 text-sm text-gray-500">{error.message}</p>

          <button
            onClick={() => reset()}
            className="mt-6 rounded bg-purple-600 px-6 py-3 text-white"
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}
