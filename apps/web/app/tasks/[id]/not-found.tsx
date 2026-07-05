import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-extrabold text-primary">404</h1>

        <h2 className="mt-4 text-2xl font-semibold">Task Not Found</h2>

        <p className="mt-3 text-muted-foreground">
          The task you are looking for does not exist or may have been deleted.
        </p>

        <Link
          href="/tasks"
          className="mt-8 inline-flex rounded-lg bg-primary px-5 py-3 text-primary-foreground transition hover:opacity-90"
        >
          Back to Tasks
        </Link>
      </div>
    </div>
  );
}
