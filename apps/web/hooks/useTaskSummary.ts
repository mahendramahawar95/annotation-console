"use client";

import { useEffect, useState } from "react";
import { streamSummary } from "@repo/api";

export function useTaskSummary(taskId: string | null) {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!taskId) {
      setSummary("");
      return;
    }

    const controller = new AbortController();

    setSummary("");
    setLoading(true);
    setError(null);

    streamSummary(taskId, controller.signal, (chunk) => {
      // Incrementally build the markdown
      setSummary((prev) => prev + chunk);
    })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError("Failed to load summary");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [taskId]);

  return {
    summary,
    loading,
    error,
  };
}
