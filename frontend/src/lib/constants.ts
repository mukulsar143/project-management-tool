export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api";

export const PROJECT_STATUSES = ["active", "completed"] as const;
export const TASK_STATUSES = ["todo", "in-progress", "done"] as const;
