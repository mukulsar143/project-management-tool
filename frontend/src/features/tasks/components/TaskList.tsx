import { EmptyState } from "../../../components/feedback/EmptyState";
import { Spinner } from "../../../components/ui/Spinner";
import { Task } from "../types";
import { TaskCard } from "./TaskCard";

type TaskListProps = {
  tasks: Task[];
  loading: boolean;
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
};

export function TaskList({ loading, onDelete, onEdit, tasks }: TaskListProps) {
  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    );
  }

  if (!tasks.length) {
    return <EmptyState title="No tasks found" message="Add tasks to plan the work inside this project." />;
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
}
