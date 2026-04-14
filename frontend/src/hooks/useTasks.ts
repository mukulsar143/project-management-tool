import { useCallback, useEffect, useState } from "react";

import { createTask, deleteTask, getTasks, updateTask } from "../api/tasks.api";
import { PaginatedResponse } from "../api/types";
import { Task, TaskPayload, TaskStatus } from "../features/tasks/types";

const emptyResponse: PaginatedResponse<Task> = {
  count: 0,
  next: null,
  previous: null,
  results: []
};

export function useTasks(projectId: number, status: TaskStatus | "") {
  const [data, setData] = useState<PaginatedResponse<Task>>(emptyResponse);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refetch = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setData(await getTasks(projectId, status));
    } catch {
      setError("Could not load tasks.");
    } finally {
      setLoading(false);
    }
  }, [projectId, status]);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  async function addTask(payload: TaskPayload) {
    await createTask(payload);
    await refetch();
  }

  async function editTask(id: number, payload: Partial<TaskPayload>) {
    await updateTask(id, payload);
    await refetch();
  }

  async function removeTask(id: number) {
    await deleteTask(id);
    await refetch();
  }

  return { data, loading, error, refetch, addTask, editTask, removeTask };
}
