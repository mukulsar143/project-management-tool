import { PaginatedResponse } from "./types";
import { apiClient } from "./axios";
import { Project, ProjectPayload, ProjectQuery } from "../features/projects/types";

export async function getProjects(query: ProjectQuery = {}): Promise<PaginatedResponse<Project>> {
  const response = await apiClient.get<PaginatedResponse<Project>>("/projects/", { params: query });
  return response.data;
}

export async function getProject(id: number): Promise<Project> {
  const response = await apiClient.get<Project>(`/projects/${id}/`);
  return response.data;
}

export async function createProject(payload: ProjectPayload): Promise<Project> {
  const response = await apiClient.post<Project>("/projects/", payload);
  return response.data;
}

export async function updateProject(id: number, payload: Partial<ProjectPayload>): Promise<Project> {
  const response = await apiClient.patch<Project>(`/projects/${id}/`, payload);
  return response.data;
}

export async function deleteProject(id: number): Promise<void> {
  await apiClient.delete(`/projects/${id}/`);
}
