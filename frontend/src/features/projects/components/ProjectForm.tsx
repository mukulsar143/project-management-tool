import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { Textarea } from "../../../components/ui/Textarea";
import { Project, ProjectPayload } from "../types";
import { projectSchema } from "../schemas";

type ProjectFormProps = {
  project?: Project;
  onSubmit: (payload: ProjectPayload) => Promise<void>;
};

export function ProjectForm({ onSubmit, project }: ProjectFormProps) {
  const { formState: { errors, isSubmitting }, handleSubmit, register } = useForm<ProjectPayload>({
    resolver: yupResolver(projectSchema),
    defaultValues: {
      title: project?.title ?? "",
      description: project?.description ?? "",
      status: project?.status ?? "active"
    }
  });

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <Input label="Title" error={errors.title?.message} {...register("title")} />
      <Textarea label="Description" error={errors.description?.message} {...register("description")} />
      <Select label="Status" error={errors.status?.message} {...register("status")}>
        <option value="active">Active</option>
        <option value="completed">Completed</option>
      </Select>
      <Button disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save project"}</Button>
    </form>
  );
}
