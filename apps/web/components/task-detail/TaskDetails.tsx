"use client";

import { Task, TaskStatus, TaskType } from "@repo/types";
import SummaryPanel from "./SummaryPanel";

interface TaskDetailsProps {
  task: Task | null;
  summary: string;
  summaryLoading: boolean;
  summaryError: string | null;
}

function formatStatus(status: TaskStatus) {
  switch (status) {
    case TaskStatus.Todo:
      return "Todo";

    case TaskStatus.InProgress:
      return "In Progress";

    case TaskStatus.QA:
      return "QA";

    case TaskStatus.Done:
      return "Done";

    case TaskStatus.Blocked:
      return "Blocked";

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

export default function TaskDetails({
  task,
  summary,
  summaryLoading,
  summaryError,
}: TaskDetailsProps) {
  if (!task) {
    return (
      <div className="rounded-lg border bg-white p-6">
        <h2 className="mb-2 text-lg font-semibold">Task Details</h2>

        <p className="text-gray-500">Select a task to view details.</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-white p-6 space-y-6">
      <div>
        <h2 className="text-xl font-semibold">{task.title}</h2>

        <p className="text-sm text-gray-500">{task.id}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InfoRow label="Type" value={formatType(task.type)} />

        <InfoRow label="Status" value={formatStatus(task.status)} />

        <InfoRow label="Assignee" value={task.assignee?.name ?? "Unassigned"} />

        <InfoRow label="Annotations" value={String(task.annotationCount)} />

        <InfoRow
          label="Updated"
          value={new Date(task.updatedAt).toLocaleString()}
        />

        <InfoRow
          label="Priority"
          value={
            typeof task.meta.priority === "string" ? task.meta.priority : "-"
          }
        />
      </div>

      <div>
        <h3 className="mb-3 text-lg font-semibold">AI Summary</h3>

        <SummaryPanel
          summary={summary}
          loading={summaryLoading}
          error={summaryError}
        />
      </div>
    </div>
  );
}

interface InfoRowProps {
  label: string;
  value: string;
}

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div>
      <div className="text-sm text-gray-500">{label}</div>

      <div className="font-medium">{value}</div>
    </div>
  );
}
