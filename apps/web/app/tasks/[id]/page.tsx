"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";

import TaskDetails from "@/components/tasks/TaskDetails";
import { useTaskSummary } from "@/hooks/useTaskSummary";

import { useAppDispatch, useAppSelector } from "@repo/store";
import { initializeTasks, selectTaskById, selectLoading } from "@repo/store";
import Loading from "../loading";

export default function TaskDetailPage() {
  const { id } = useParams<{ id: string }>();

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(initializeTasks());
  }, [dispatch]);

  const task = useAppSelector((state) => selectTaskById(state, id));

  const loading = useAppSelector(selectLoading);

  const {
    summary,
    loading: summaryLoading,
    error: summaryError,
  } = useTaskSummary(task?.id ?? null);

  if (loading) {
    return <Loading />;
  }

  if (!task) {
    return <div className="mx-auto max-w-5xl p-8">Task not found</div>;
  }

  return (
    <main className="mx-auto max-w-5xl p-8">
      <TaskDetails
        task={task}
        summary={summary}
        summaryLoading={summaryLoading}
        summaryError={summaryError}
      />
    </main>
  );
}
