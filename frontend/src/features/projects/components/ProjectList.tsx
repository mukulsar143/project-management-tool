import { EmptyState } from "../../../components/feedback/EmptyState";
import { Spinner } from "../../../components/ui/Spinner";
import { Project } from "../types";
import { ProjectCard } from "./ProjectCard";

type ProjectListProps = {
  projects: Project[];
  loading: boolean;
  onEdit: (project: Project) => void;
  onDelete: (projectId: number) => void;
};

export function ProjectList({ loading, onDelete, onEdit, projects }: ProjectListProps) {
  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    );
  }

  if (!projects.length) {
    return <EmptyState title="No projects found" message="Create a project to start tracking work." />;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
}
