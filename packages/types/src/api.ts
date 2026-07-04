import type { RawTask } from "./task.js";

export interface TaskListResponse {
  page: number;
  pageSize: number;
  total: number;
  items: RawTask[];
}
