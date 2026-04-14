import { PaginatedResponse } from "./types";
import { apiClient } from "./axios";
import { Task, TaskPayload, TaskStatus } from "../features/tasks/types";

export async function getTasks(project: number, status?: TaskStatus | ""): Promise<PaginatedResponse<Task>> {
  const response = await apiClient.get<PaginatedResponse<Task>>("/tasks/", {
    params: { project, status: status || undefined }
  });
  return response.data;
}

export async function createTask(payload: TaskPayload): Promise<Task> {
  const response = await apiClient.post<Task>("/tasks/", payload);
  return response.data;
}

export async function updateTask(id: number, payload: Partial<TaskPayload>): Promise<Task> {
  const response = await apiClient.patch<Task>(`/tasks/${id}/`, payload);
  return response.data;
}

export async function deleteTask(id: number): Promise<void> {
  await apiClient.delete(`/tasks/${id}/`);
}
