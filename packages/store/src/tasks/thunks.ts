import { createAsyncThunk } from "@reduxjs/toolkit";

import { getTasks } from "@repo/api";
import { loadTasksCache, saveTasksCache } from "@repo/cache";

import { taskActions } from "./taskSlice";

export const initializeTasks = createAsyncThunk(
  "tasks/initialize",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      // Load cached tasks first
      const cache = await loadTasksCache();

      if (cache) {
        dispatch(taskActions.setTasks(cache.tasks));
        dispatch(taskActions.setTotal(cache.total));
        dispatch(taskActions.setStale(true));
      }

      // Fetch fresh tasks
      const response = await getTasks({
        page: 1,
        pageSize: 20,
      });

      dispatch(taskActions.setTasks(response.items));
      dispatch(taskActions.setTotal(response.total));
      dispatch(taskActions.setStale(false));

      // Update cache
      await saveTasksCache(response.items, response.total);

      return response.items;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
