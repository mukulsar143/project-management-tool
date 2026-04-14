import { useCallback, useEffect, useState } from "react";

import { createProject, deleteProject, getProjects, updateProject } from "../api/projects.api";
import { PaginatedResponse } from "../api/types";
import { Project, ProjectPayload, ProjectQuery } from "../features/projects/types";

const emptyResponse: PaginatedResponse<Project> = {
  count: 0,
  next: null,
  previous: null,
  results: []
};

export function useProjects(query: ProjectQuery) {
  const [data, setData] = useState<PaginatedResponse<Project>>(emptyResponse);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refetch = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setData(await getProjects(query));
    } catch {
      setError("Could not load projects.");
    } finally {
      setLoading(false);
    }
  }, [query.page, query.search, query.status]);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  async function addProject(payload: ProjectPayload) {
    await createProject(payload);
    await refetch();
  }

  async function editProject(id: number, payload: Partial<ProjectPayload>) {
    await updateProject(id, payload);
    await refetch();
  }

  async function removeProject(id: number) {
    await deleteProject(id);
    await refetch();
  }

  return { data, loading, error, refetch, addProject, editProject, removeProject };
}
