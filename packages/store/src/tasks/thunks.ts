import { createAsyncThunk } from "@reduxjs/toolkit";

import { getTasks } from "@repo/api";
import { loadTasksCache, saveTasksCache } from "@repo/cache";

import { taskActions } from "./taskSlice";

interface FetchTasksParams {
  page: number;
  pageSize: number;
}

export const initializeTasks = createAsyncThunk(
  "tasks/initialize",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      // 1. Load cache
      const cache = await loadTasksCache();

      if (cache) {
        dispatch(taskActions.setTasks(cache.tasks));
        dispatch(taskActions.setTotal(cache.total));
        dispatch(taskActions.setStale(true));
      }

      // 2. Fetch first page
      const response = await getTasks({
        page: 1,
        pageSize: 20,
      });

      dispatch(taskActions.setTasks(response.items));
      dispatch(taskActions.setTotal(response.total));
      dispatch(taskActions.setStale(false));

      // 3. Save cache
      await saveTasksCache(response.items, response.total);

      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  async (
    { page, pageSize }: FetchTasksParams,
    { dispatch, rejectWithValue },
  ) => {
    try {
      const response = await getTasks({
        page,
        pageSize,
      });

      dispatch(taskActions.setTasks(response.items));
      dispatch(taskActions.setTotal(response.total));

      // Update cache with the latest page
      await saveTasksCache(response.items, response.total);

      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
