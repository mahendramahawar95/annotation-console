"use client";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ reset }: ErrorProps) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
        <div className="mb-4 text-5xl">⚠️</div>

        <h1 className="text-2xl font-bold">Something went wrong</h1>

        <p className="mt-2 text-sm text-muted-foreground">
          We couldnt load this task. Please try again.
        </p>

        <button
          onClick={reset}
          className="mt-6 rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
