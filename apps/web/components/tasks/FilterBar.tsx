"use client";

import { TaskStatus, TaskType } from "@repo/types";

interface Props {
  status: TaskStatus | "all";
  type: TaskType | "all";

  onStatusChange(value: TaskStatus | "all"): void;
  onTypeChange(value: TaskType | "all"): void;
}

export default function FilterBar({
  status,
  type,
  onStatusChange,
  onTypeChange,
}: Props) {
  return (
    <div className="mb-4 flex gap-4">
      <select
        className="rounded border p-2"
        value={status}
        onChange={(e) => onStatusChange(e.target.value as TaskStatus | "all")}
      >
        <option value="all">All Status</option>
        <option value={TaskStatus.Todo}>Todo</option>
        <option value={TaskStatus.InProgress}>In Progress</option>
        <option value={TaskStatus.QA}>QA</option>
        <option value={TaskStatus.Done}>Done</option>
        <option value={TaskStatus.Blocked}>Blocked</option>
      </select>

      <select
        className="rounded border p-2"
        value={type}
        onChange={(e) => onTypeChange(e.target.value as TaskType | "all")}
      >
        <option value="all">All Types</option>
        <option value={TaskType.Image}>Image</option>
        <option value={TaskType.Audio}>Audio</option>
        <option value={TaskType.Text}>Text</option>
      </select>
    </div>
  );
}
