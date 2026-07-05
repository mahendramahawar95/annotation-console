"use client";

interface Props {
  currentPage: number;
  total: number;
  pageSize: number;

  onChange(page: number): void;
}

export default function Pagination({
  currentPage,
  total,
  pageSize,
  onChange,
}: Props) {
  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="mt-6 flex items-center justify-between">
      <button
        disabled={currentPage === 1}
        onClick={() => onChange(currentPage - 1)}
        className="rounded border px-4 py-2 disabled:opacity-50"
      >
        Previous
      </button>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() => onChange(currentPage + 1)}
        className="rounded border px-4 py-2 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
