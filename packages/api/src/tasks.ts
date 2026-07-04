import { RawTask, Task, TaskListResponse } from "@repo/types";

import { apiFetch } from "./client";

import { normalizeTask, normalizeTasks } from "./normalize";

export interface GetTasksParams {
  page: number;
  pageSize: number;
}

export interface TaskList {
  page: number;
  pageSize: number;
  total: number;
  items: Task[];
}

export async function getTasks(params: GetTasksParams): Promise<TaskList> {
  const response = await apiFetch<TaskListResponse>(
    `/api/tasks?page=${params.page}&pageSize=${params.pageSize}`,
  );

  return {
    page: response.page,
    pageSize: response.pageSize,
    total: response.total,
    items: normalizeTasks(response.items),
  };
}

export async function getTask(id: string): Promise<Task> {
  const task = await apiFetch<RawTask>(`/api/tasks/${id}`);

  return normalizeTask(task);
}
