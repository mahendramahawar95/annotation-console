// Raw types from backend

export interface RawUser {
  id: string;
  name: string;
}

export interface RawTask {
  id: string;
  title: string;
  type: string;
  status: string;
  assignee: RawUser | null;
  annotationCount: number | string;
  updatedAt: number | string;
  meta: Record<string, unknown>;
}

// Normalized Types

export enum TaskType {
  Image = "image",
  Audio = "audio",
  Text = "text",
  Unknown = "unknown",
}

export enum TaskStatus {
  Todo = "todo",
  InProgress = "in_progress",
  QA = "qa",
  Done = "done",
  Blocked = "blocked",
  Unknown = "unknown",
}

export interface User {
  id: string;
  name: string;
}

export interface TaskMeta {
  priority?: string;
  note?: string;
  [key: string]: unknown;
}

export interface Task {
  id: string;
  title: string;

  type: TaskType;
  status: TaskStatus;

  assignee: User | null;

  annotationCount: number;

  updatedAt: number;

  meta: TaskMeta;
}
