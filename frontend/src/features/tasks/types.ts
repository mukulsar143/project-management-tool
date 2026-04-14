export type TaskStatus = "todo" | "in-progress" | "done";

export type Task = {
  id: number;
  project: number;
  title: string;
  description: string;
  status: TaskStatus;
  due_date: string | null;
  created_at: string;
  updated_at: string;
};

export type TaskPayload = {
  project: number;
  title: string;
  description?: string;
  status: TaskStatus;
  due_date?: string | null;
};
