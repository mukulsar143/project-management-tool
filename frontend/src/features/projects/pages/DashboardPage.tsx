import { useMemo, useState } from "react";

import { AppLayout } from "../../../components/layout/AppLayout";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { Pagination } from "../../../components/ui/Pagination";
import { useProjects } from "../../../hooks/useProjects";
import { Project, ProjectPayload, ProjectStatus } from "../types";
import { ProjectFilters } from "../components/ProjectFilters";
import { ProjectForm } from "../components/ProjectForm";
import { ProjectList } from "../components/ProjectList";

export function DashboardPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ProjectStatus | "">("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>();
  const query = useMemo(() => ({ page, search: search || undefined, status }), [page, search, status]);
  const { addProject, data, editProject, error, loading, removeProject } = useProjects(query);

  function openCreateModal() {
    setEditingProject(undefined);
    setModalOpen(true);
  }

  function openEditModal(project: Project) {
    setEditingProject(project);
    setModalOpen(true);
  }

  async function submitProject(payload: ProjectPayload) {
    if (editingProject) {
      await editProject(editingProject.id, payload);
    } else {
      await addProject(payload);
    }
    setModalOpen(false);
  }

  async function handleDelete(projectId: number) {
    if (window.confirm("Delete this project and its tasks?")) {
      await removeProject(projectId);
    }
  }

  return (
    <AppLayout>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold text-ink">Projects</h1>
          <p className="mt-2 text-slate-600">Keep active work visible and completed work tidy.</p>
        </div>
        <Button onClick={openCreateModal}>New project</Button>
      </div>

      <div className="mb-6">
        <ProjectFilters
          search={search}
          status={status}
          onSearchChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          onStatusChange={(value) => {
            setStatus(value);
            setPage(1);
          }}
        />
      </div>

      {error && <p className="mb-4 rounded-md bg-coral/10 p-3 text-sm text-coral">{error}</p>}
      <ProjectList projects={data.results} loading={loading} onEdit={openEditModal} onDelete={handleDelete} />
      <Pagination
        page={page}
        count={data.count}
        hasNext={Boolean(data.next)}
        hasPrevious={Boolean(data.previous)}
        onPageChange={setPage}
      />

      <Modal
        title={editingProject ? "Edit project" : "New project"}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      >
        <ProjectForm project={editingProject} onSubmit={submitProject} />
      </Modal>
    </AppLayout>
  );
}
