"use client";

import { Task, TaskStatus, TaskType } from "@repo/types";

interface TaskTableProps {
  tasks: Task[];

  loading: boolean;

  selectedTaskId: string | null;

  onSelect(task: Task): void;
}

function formatStatus(status: TaskStatus) {
  switch (status) {
    case TaskStatus.InProgress:
      return "In Progress";

    case TaskStatus.Done:
      return "Done";

    case TaskStatus.QA:
      return "QA";

    case TaskStatus.Blocked:
      return "Blocked";

    case TaskStatus.Todo:
      return "Todo";

    default:
      return "Unknown";
  }
}

function formatType(type: TaskType) {
  switch (type) {
    case TaskType.Image:
      return "Image";

    case TaskType.Audio:
      return "Audio";

    case TaskType.Text:
      return "Text";

    default:
      return "Unknown";
  }
}

export default function TaskTable({
  tasks,
  loading,
  selectedTaskId,
  onSelect,
}: TaskTableProps) {
  if (loading) {
    return (
      <div className="rounded-lg border p-6 text-center">Loading tasks...</div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="rounded-lg border p-6 text-center">No tasks found.</div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border">
      <table className="w-full border-collapse">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Sr</th>
            <th className="p-3 text-left">Title</th>

            <th className="p-3 text-left">Type</th>

            <th className="p-3 text-left">Status</th>

            <th className="p-3 text-left">Assignee</th>

            <th className="p-3 text-right">Annotations</th>

            <th className="p-3 text-left">Updated</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task, index) => (
            <tr
              key={task.id}
              onClick={() => onSelect(task)}
              className={`cursor-pointer border-t transition hover:bg-gray-50 ${
                selectedTaskId === task.id ? "bg-blue-50" : ""
              }`}
            >
              <td className="p-3 font-medium">{index + 1}</td>

              <td className="p-3 font-medium">{task.title}</td>

              <td className="p-3">{formatType(task.type)}</td>

              <td className="p-3">{formatStatus(task.status)}</td>

              <td className="p-3">{task.assignee?.name ?? "Unassigned"}</td>

              <td className="p-3 text-right">{task.annotationCount}</td>

              <td className="p-3">
                {new Date(task.updatedAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
