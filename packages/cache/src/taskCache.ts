import { Task } from "@repo/types";
import { db } from "./db";

const TASK_CACHE_KEY = "tasks";

export interface CachedTasks {
  tasks: Task[];
  cachedAt: number;
  total: number;
}

export async function saveTasksCache(tasks: Task[], total: number) {
  const payload: CachedTasks = {
    tasks,
    total,
    cachedAt: Date.now(),
  };

  await db.setItem(TASK_CACHE_KEY, payload);
}

export async function loadTasksCache() {
  return db.getItem<CachedTasks>(TASK_CACHE_KEY);
}

export async function clearTaskCache() {
  await db.removeItem(TASK_CACHE_KEY);
}
