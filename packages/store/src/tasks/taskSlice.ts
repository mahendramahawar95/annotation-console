import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { tasksAdapter } from "./adapter";

import type { RootState } from "../store";

import type { Task } from "@repo/types";

import type { TaskFilters } from "./types";

const defaultFilters: TaskFilters = {
  search: "",
  status: "all",
  type: "all",
  cachedTasks: {} as Record<string, Task>,
  page: 1,
  pageSize: 20,

  sortBy: "updatedAt",
  sortOrder: "desc",
};

const filters: TaskFilters = {
  search: "",
  cachedTasks: {} as Record<string, Task>,
  status: "all",

  type: "all",

  page: 1,

  pageSize: 20,

  sortBy: "updatedAt",

  sortOrder: "desc",
};

const initialState = tasksAdapter.getInitialState({
  loading: false,
  error: null as string | null,
  total: 0,
  stale: false,
  cachedTasks: {} as Record<string, Task>,
  // ADD THIS
  selectedTaskId: null as string | null,

  filters,
});

const taskSlice = createSlice({
  name: "tasks",

  initialState,

  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },

    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },

    setTotal(state, action: PayloadAction<number>) {
      state.total = action.payload;
    },

    setTasks(state, action: PayloadAction<Task[]>) {
      tasksAdapter.setAll(state, action.payload);
    },
    setSelectedTask(state, action: PayloadAction<string | null>) {
      state.selectedTaskId = action.payload;
    },

    addTask(state, action: PayloadAction<Task>) {
      tasksAdapter.addOne(state, action.payload);
    },

    updateTask(state, action: PayloadAction<Task>) {
      tasksAdapter.upsertOne(state, action.payload);
    },

    removeTask(state, action: PayloadAction<string>) {
      tasksAdapter.removeOne(state, action.payload);
    },

    updateStatus(
      state,
      action: PayloadAction<{
        id: string;
        status: Task["status"];
        updatedAt: number;
      }>,
    ) {
      tasksAdapter.updateOne(state, {
        id: action.payload.id,

        changes: {
          status: action.payload.status,

          updatedAt: action.payload.updatedAt,
        },
      });
    },

    updateAssignee(
      state,
      action: PayloadAction<{
        id: string;

        assignee: Task["assignee"];
      }>,
    ) {
      tasksAdapter.updateOne(state, {
        id: action.payload.id,

        changes: {
          assignee: action.payload.assignee,
        },
      });
    },

    incrementAnnotation(state, action: PayloadAction<string>) {
      const task = state.entities[action.payload];

      if (task) {
        task.annotationCount += 1;
      }
    },

    setSearch(state, action: PayloadAction<string>) {
      state.filters.search = action.payload;

      state.filters.page = 1;
    },

    setStatusFilter(state, action: PayloadAction<TaskFilters["status"]>) {
      state.filters.status = action.payload;

      state.filters.page = 1;
    },

    setTypeFilter(state, action: PayloadAction<TaskFilters["type"]>) {
      state.filters.type = action.payload;

      state.filters.page = 1;
    },

    setPage(state, action: PayloadAction<number>) {
      state.filters.page = action.payload;
    },

    setSort(
      state,
      action: PayloadAction<{
        sortBy: "updatedAt" | "title" | "annotationCount";
        sortOrder: "asc" | "desc";
      }>,
    ) {
      state.filters.sortBy = action.payload.sortBy;

      state.filters.sortOrder = action.payload.sortOrder;
    },
    setSortBy(
      state,
      action: PayloadAction<"updatedAt" | "title" | "annotationCount">,
    ) {
      state.filters.sortBy = action.payload;
    },

    setSortOrder(state, action: PayloadAction<"asc" | "desc">) {
      state.filters.sortOrder = action.payload;
    },

    setStale(state, action: PayloadAction<boolean>) {
      state.stale = action.payload;
    },
    upsertTask(state, action: PayloadAction<Task>) {
      tasksAdapter.upsertOne(state, action.payload);
    },
    cacheTask(state, action: PayloadAction<Task>) {
      state.cachedTasks[action.payload.id] = action.payload;
    },
    resetFilters(state) {
      state.filters = defaultFilters;
    },
  },
});

export const taskReducer = taskSlice.reducer;

export const taskActions = taskSlice.actions;
