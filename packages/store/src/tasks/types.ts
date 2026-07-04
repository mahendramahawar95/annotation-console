import { TaskStatus, TaskType } from "@repo/types";

export interface TaskFilters {
  search: string;

  status: TaskStatus | "all";

  type: TaskType | "all";

  page: number;

  pageSize: number;

  sortBy: "updatedAt" | "title" | "annotationCount";

  sortOrder: "asc" | "desc";
}
