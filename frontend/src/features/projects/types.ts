export type ProjectStatus = "active" | "completed";

export type Project = {
  id: number;
  title: string;
  description: string;
  status: ProjectStatus;
  task_count: number;
  created_at: string;
  updated_at: string;
};

export type ProjectPayload = {
  title: string;
  description?: string;
  status: ProjectStatus;
};

export type ProjectQuery = {
  page?: number;
  search?: string;
  status?: ProjectStatus | "";
};
