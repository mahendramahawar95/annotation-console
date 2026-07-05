"use client";

import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@repo/store";

import {
  initializeTasks,
  selectVisibleTasks,
  selectLoading,
  selectError,
  selectSelectedTask,
  selectIsStale,
  taskActions,
  fetchTasks,
} from "@repo/store";

import TaskTable from "@/components/tasks/TaskTable";
import TaskDetails from "@/components/tasks/TaskDetails";

import useTaskFeed from "@/hooks/useTaskFeed";
import { useTaskSummary } from "@/hooks/useTaskSummary";
import SearchBar from "@/components/tasks/SearchBar";
import FilterBar from "@/components/tasks/FilterBar";
import SortDropdown from "@/components/tasks/SortDropdown";
import Pagination from "@/components/tasks/Pagination";

export default function HomePage() {
  const dispatch = useAppDispatch();

  useTaskFeed();

  const tasks = useAppSelector(selectVisibleTasks);

  const loading = useAppSelector(selectLoading);

  const error = useAppSelector(selectError);

  const stale = useAppSelector(selectIsStale);

  const selectedTask = useAppSelector(selectSelectedTask);

  const search = useAppSelector((state) => state.tasks.filters.search ?? "");
  const status = useAppSelector((state) => state.tasks.filters.status ?? "all");
  const type = useAppSelector((state) => state.tasks.filters.type ?? "all");
  const sortBy = useAppSelector((state) => state.tasks.filters.sortBy);
  const sortOrder = useAppSelector((state) => state.tasks.filters.sortOrder);
  const page = useAppSelector((state) => state.tasks.filters.page ?? 1);
  const pageSize = useAppSelector(
    (state) => state.tasks.filters.pageSize ?? 10,
  );
  const total = useAppSelector((state) => state.tasks.total ?? tasks.length);

  useEffect(() => {
    dispatch(initializeTasks());
  }, [dispatch]);

  const {
    summary,
    loading: summaryLoading,
    error: summaryError,
  } = useTaskSummary(selectedTask?.id ?? null);

  return (
    <main className="mx-auto max-w-7xl p-8">
      <h1 className="mb-8 text-3xl font-bold">Annotation Activity Console</h1>

      {stale && (
        <div className="mb-4 rounded bg-yellow-100 p-3">
          Showing cached data...
        </div>
      )}

      {error && <div className="mb-4 rounded bg-red-100 p-3">{error}</div>}

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-7">
          {/* Search */}

          <SearchBar
            value={search}
            onChange={(value) => dispatch(taskActions.setSearch(value))}
          />

          <FilterBar
            status={status}
            type={type}
            onStatusChange={(value) =>
              dispatch(taskActions.setStatusFilter(value))
            }
            onTypeChange={(value) => dispatch(taskActions.setTypeFilter(value))}
          />

          <SortDropdown
            value={sortBy}
            onChange={(value) => dispatch(taskActions.setSortBy(value))}
          />
          <select
            className="rounded border p-2"
            value={sortOrder}
            onChange={(e) =>
              dispatch(
                taskActions.setSortOrder(e.target.value as "asc" | "desc"),
              )
            }
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>

          <button
            onClick={() => {
              dispatch(taskActions.resetFilters());

              dispatch(
                fetchTasks({
                  page: 1,
                  pageSize: 20,
                }),
              );
            }}
            className="rounded bg-gray-200 px-4 py-2 hover:bg-gray-300"
          >
            Reset Filters
          </button>

          <Pagination
            currentPage={page}
            pageSize={pageSize}
            total={total}
            onChange={(page) => {
              dispatch(taskActions.setPage(page));
              dispatch(fetchTasks({ page, pageSize }));
            }}
          />

          {/* Filter */}

          {/* Sort */}

          {/* Pagination */}

          <TaskTable
            tasks={tasks}
            loading={loading}
            selectedTaskId={selectedTask?.id ?? null}
            onSelect={(task) => dispatch(taskActions.setSelectedTask(task.id))}
          />
        </div>

        <div className="col-span-5">
          <TaskDetails
            task={selectedTask}
            summary={summary}
            summaryLoading={summaryLoading}
            summaryError={summaryError}
          />
        </div>
      </div>
    </main>
  );
}
