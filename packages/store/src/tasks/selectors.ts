import { createSelector } from "@reduxjs/toolkit";
import { tasksAdapter } from "./adapter";
import type { RootState } from "../store";

const selectTasksState = (state: RootState) => state.tasks;

/**
 * Entity Adapter Selectors
 */
export const {
  selectAll: selectAllTasks,
  selectById: selectTaskById,
  selectEntities: selectTaskEntities,
  selectIds: selectTaskIds,
  selectTotal: selectLoadedTaskCount,
} = tasksAdapter.getSelectors(selectTasksState);

/**
 * UI State
 */
export const selectLoading = (state: RootState) => state.tasks.loading;

export const selectError = (state: RootState) => state.tasks.error;

export const selectFilters = (state: RootState) => state.tasks.filters;

export const selectIsStale = (state: RootState) => state.tasks.stale;

export const selectTotalTasks = (state: RootState) => state.tasks.total;

export const selectSelectedTask = createSelector(
  [selectTaskEntities, (state: RootState) => state.tasks.selectedTaskId],
  (entities, selectedId) => {
    if (!selectedId) {
      return null;
    }

    return entities[selectedId] ?? null;
  },
);

/**
 * Filter + Search + Sort
 */
export const selectVisibleTasks = createSelector(
  [selectAllTasks, selectFilters],
  (tasks, filters) => {
    let filtered = [...tasks];

    // Search
    if (filters.search.trim()) {
      const keyword = filters.search.toLowerCase();

      filtered = filtered.filter((task) =>
        task.title.toLowerCase().includes(keyword),
      );
    }

    // Type Filter
    if (filters.type !== "all") {
      filtered = filtered.filter((task) => task.type === filters.type);
    }

    // Status Filter
    if (filters.status !== "all") {
      filtered = filtered.filter((task) => task.status === filters.status);
    }

    // Sort
    filtered.sort((a, b) => {
      let result = 0;

      switch (filters.sortBy) {
        case "title":
          result = a.title.localeCompare(b.title);
          break;

        case "annotationCount":
          result = a.annotationCount - b.annotationCount;
          break;

        case "updatedAt":
        default:
          result = a.updatedAt - b.updatedAt;
      }

      return filters.sortOrder === "asc" ? result : -result;
    });

    return filtered;
  },
);

/**
 * Bonus
 * Count tasks by status
 */
export const selectTasksPerStatus = createSelector([selectAllTasks], (tasks) =>
  tasks.reduce<Record<string, number>>((acc, task) => {
    acc[task.status] = (acc[task.status] ?? 0) + 1;

    return acc;
  }, {}),
);
