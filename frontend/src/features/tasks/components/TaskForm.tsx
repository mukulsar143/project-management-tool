import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { Textarea } from "../../../components/ui/Textarea";
import { Task, TaskPayload } from "../types";
import { taskSchema } from "../schemas";

type TaskFormValues = Omit<TaskPayload, "project">;

type TaskFormProps = {
  projectId: number;
  task?: Task;
  onSubmit: (payload: TaskPayload) => Promise<void>;
};

export function TaskForm({ onSubmit, projectId, task }: TaskFormProps) {
  const { formState: { errors, isSubmitting }, handleSubmit, register } = useForm<TaskFormValues>({
    resolver: yupResolver(taskSchema),
    defaultValues: {
      title: task?.title ?? "",
      description: task?.description ?? "",
      status: task?.status ?? "todo",
      due_date: task?.due_date ?? ""
    }
  });

  async function submit(values: TaskFormValues) {
    await onSubmit({ ...values, project: projectId, due_date: values.due_date || null });
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(submit)}>
      <Input label="Title" error={errors.title?.message} {...register("title")} />
      <Textarea label="Description" error={errors.description?.message} {...register("description")} />
      <Select label="Status" error={errors.status?.message} {...register("status")}>
        <option value="todo">Todo</option>
        <option value="in-progress">In progress</option>
        <option value="done">Done</option>
      </Select>
      <Input label="Due date" type="date" error={errors.due_date?.message} {...register("due_date")} />
      <Button disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save task"}</Button>
    </form>
  );
}
