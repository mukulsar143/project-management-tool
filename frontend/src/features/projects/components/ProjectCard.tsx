import { Link } from "react-router-dom";

import { Button } from "../../../components/ui/Button";
import { StatusBadge } from "../../../components/ui/StatusBadge";
import { Project } from "../types";

type ProjectCardProps = {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (projectId: number) => void;
};

export function ProjectCard({ onDelete, onEdit, project }: ProjectCardProps) {
  return (
    <article className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Link to={`/projects/${project.id}`} className="text-lg font-semibold text-ink hover:text-sky">
            {project.title}
          </Link>
          <p className="mt-2 line-clamp-3 text-sm text-slate-600">{project.description || "No description yet."}</p>
        </div>
        <StatusBadge status={project.status} />
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-sm text-slate-500">{project.task_count} tasks</span>
        <div className="flex gap-2">
          <Button type="button" variant="secondary" onClick={() => onEdit(project)}>
            Edit
          </Button>
          <Button type="button" variant="danger" onClick={() => onDelete(project.id)}>
            Delete
          </Button>
        </div>
      </div>
    </article>
  );
}
