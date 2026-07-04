import {
  RawTask,
  RawUser,
  Task,
  TaskStatus,
  TaskType,
  User,
} from "@repo/types";

/**
 * Normalize task type.
 * Unknown values are mapped to TaskType.Unknown instead of throwing.
 */
export function normalizeTaskType(type: string): TaskType {
  switch (type.toLowerCase()) {
    case "image":
      return TaskType.Image;

    case "audio":
      return TaskType.Audio;

    case "text":
      return TaskType.Text;

    default:
      return TaskType.Unknown;
  }
}

/**
 * Normalize task status.
 * Handles inconsistent casing/spelling from the backend.
 */
export function normalizeTaskStatus(status: string): TaskStatus {
  switch (status.trim().toLowerCase()) {
    case "todo":
      return TaskStatus.Todo;

    case "inprogress":
    case "in_progress":
      return TaskStatus.InProgress;

    case "qa":
      return TaskStatus.QA;

    case "done":
      return TaskStatus.Done;

    case "blocked":
      return TaskStatus.Blocked;

    default:
      return TaskStatus.Unknown;
  }
}

/**
 * Normalize user.
 */
export function normalizeUser(user: RawUser | null): User | null {
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
  };
}

/**
 * Normalize annotation count.
 * Converts strings to numbers safely.
 */
export function normalizeAnnotationCount(value: number | string): number {
  if (typeof value === "number") {
    return value;
  }

  const parsed = Number(value);

  return Number.isNaN(parsed) ? 0 : parsed;
}

/**
 * Normalize timestamp.
 * Backend sends either epoch milliseconds or ISO string.
 * Always store epoch milliseconds.
 */
export function normalizeUpdatedAt(value: number | string): number {
  if (typeof value === "number") {
    return value;
  }

  const parsed = new Date(value).getTime();

  return Number.isNaN(parsed) ? Date.now() : parsed;
}

/**
 * Normalize a single task.
 */
export function normalizeTask(raw: RawTask): Task {
  return {
    id: raw.id,
    title: raw.title,

    type: normalizeTaskType(raw.type),

    status: normalizeTaskStatus(raw.status),

    assignee: normalizeUser(raw.assignee),

    annotationCount: normalizeAnnotationCount(raw.annotationCount),

    updatedAt: normalizeUpdatedAt(raw.updatedAt),

    meta: {
      ...raw.meta,
    },
  };
}

/**
 * Normalize multiple tasks.
 */
export function normalizeTasks(tasks: RawTask[]): Task[] {
  return tasks.map(normalizeTask);
}
