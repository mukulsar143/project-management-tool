import { format } from "date-fns";

import { Button } from "../../../components/ui/Button";
import { StatusBadge } from "../../../components/ui/StatusBadge";
import { Task } from "../types";

type TaskCardProps = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
};

export function TaskCard({ onDelete, onEdit, task }: TaskCardProps) {
  return (
    <article className="rounded-md border border-slate-200 bg-white p-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-ink">{task.title}</h3>
            <StatusBadge status={task.status} />
          </div>
          <p className="mt-2 text-sm text-slate-600">{task.description || "No description yet."}</p>
          {task.due_date && (
            <p className="mt-3 text-xs font-medium text-slate-500">
              Due {format(new Date(`${task.due_date}T00:00:00`), "MMM d, yyyy")}
            </p>
          )}
        </div>
        <div className="flex shrink-0 gap-2">
          <Button type="button" variant="secondary" onClick={() => onEdit(task)}>
            Edit
          </Button>
          <Button type="button" variant="danger" onClick={() => onDelete(task.id)}>
            Delete
          </Button>
        </div>
      </div>
    </article>
  );
}
