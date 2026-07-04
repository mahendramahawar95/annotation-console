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
} from "@repo/store";

import TaskTable from "@/components/tasks/TaskTable";
import TaskDetails from "@/components/tasks/TaskDetails";

import useTaskFeed from "@/hooks/useTaskFeed";
import { useTaskSummary } from "@/hooks/useTaskSummary";

export default function HomePage() {
  const dispatch = useAppDispatch();

  useTaskFeed();

  const tasks = useAppSelector(selectVisibleTasks);

  const loading = useAppSelector(selectLoading);

  const error = useAppSelector(selectError);

  const stale = useAppSelector(selectIsStale);

  const selectedTask = useAppSelector(selectSelectedTask);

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
