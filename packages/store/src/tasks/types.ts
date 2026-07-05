import { TaskStatus, TaskType, Task } from "@repo/types";

export interface TaskFilters {
  search: string;

  status: TaskStatus | "all";

  type: TaskType | "all";

  cachedTasks: Record<string, Task>;

  page: number;

  pageSize: number;

  sortBy: "updatedAt" | "title" | "annotationCount";

  sortOrder: "asc" | "desc";
}
