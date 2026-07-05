import Link from "next/link";
import { ArrowRight, PencilLine } from "lucide-react";

export default function Page() {
  return (
    <section className="relative max-w-4xl m-auto mt-4 mb-4 overflow-hidden rounded-3xl border border-slate-200 bg-white px-8 py-16 shadow-xl">
      {/* Decorative Blur */}
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-blue-100 blur-3xl opacity-40" />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-indigo-100 blur-3xl opacity-40" />

      {/* Decorative Dots */}
      <div className="absolute left-12 top-12 grid grid-cols-5 gap-2 opacity-20">
        {Array.from({ length: 25 }).map((_, i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-blue-500" />
        ))}
      </div>

      <div className="absolute bottom-12 right-12 grid grid-cols-5 gap-2 opacity-20">
        {Array.from({ length: 25 }).map((_, i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-blue-500" />
        ))}
      </div>

      <div className="relative mx-auto text-center">
        {/* Icon */}
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 ring-8 ring-blue-100">
          <PencilLine className="h-10 w-10 text-blue-600" />
        </div>

        {/* Heading */}
        <h1 className="mt-10 text-5xl font-extrabold tracking-tight text-slate-900">
          Welcome to
          <span className="mt-2 block text-blue-600">Annotation Console</span>
        </h1>

        {/* Divider */}
        <div className="mx-auto my-8 h-1 w-20 rounded-full bg-blue-500" />

        {/* Description */}
        <p className="mx-auto  text-lg leading-8 text-slate-600">
          Your central workspace for managing annotation tasks, reviewing
          progress, and collaborating with your team efficiently. Explore your
          assignments and stay productive with real-time updates.
        </p>

        {/* Info Box */}
        <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-6">
          <p className="text-base text-slate-700">
            Click the button below to access the{" "}
            <span className="font-semibold text-blue-600">
              Annotation Console
            </span>{" "}
            and start managing your annotation tasks.
          </p>
        </div>

        {/* Button */}
        <Link
          href="/tasks"
          className="mt-10 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
        >
          Go to Annotation Console
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}
