import { Select } from "../../../components/ui/Select";
import { TaskStatus } from "../types";

type TaskStatusFilterProps = {
  status: TaskStatus | "";
  onChange: (status: TaskStatus | "") => void;
};

export function TaskStatusFilter({ onChange, status }: TaskStatusFilterProps) {
  return (
    <Select value={status} onChange={(event) => onChange(event.target.value as TaskStatus | "")}>
      <option value="">All tasks</option>
      <option value="todo">Todo</option>
      <option value="in-progress">In progress</option>
      <option value="done">Done</option>
    </Select>
  );
}
