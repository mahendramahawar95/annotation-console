"use client";

export type SortOption = "updatedAt" | "title" | "annotationCount";
interface Props {
  value: SortOption;
  onChange(value: SortOption): void;
}

export default function SortDropdown({ value, onChange }: Props) {
  return (
    <select
      className="mb-4 rounded border p-2"
      value={value}
      onChange={(e) => onChange(e.target.value as SortOption)}
    >
      <option value="updatedAt">Updated Time</option>

      <option value="title">Title</option>
    </select>
  );
}
