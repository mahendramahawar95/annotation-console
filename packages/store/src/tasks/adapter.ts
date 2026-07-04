import { createEntityAdapter } from "@reduxjs/toolkit";
import type { Task } from "@repo/types";

export const tasksAdapter = createEntityAdapter<Task>({
  sortComparer: (a, b) => b.updatedAt - a.updatedAt,
});
