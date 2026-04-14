import { ProjectStatus } from "../types";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";

type ProjectFiltersProps = {
  search: string;
  status: ProjectStatus | "";
  onSearchChange: (value: string) => void;
  onStatusChange: (value: ProjectStatus | "") => void;
};

export function ProjectFilters({ onSearchChange, onStatusChange, search, status }: ProjectFiltersProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_220px]">
      <Input
        aria-label="Search projects"
        placeholder="Search projects"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <Select
        aria-label="Filter project status"
        value={status}
        onChange={(event) => onStatusChange(event.target.value as ProjectStatus | "")}
      >
        <option value="">All statuses</option>
        <option value="active">Active</option>
        <option value="completed">Completed</option>
      </Select>
    </div>
  );
}
