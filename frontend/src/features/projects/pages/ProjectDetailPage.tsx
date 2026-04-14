import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getProject } from "../../../api/projects.api";
import { AppLayout } from "../../../components/layout/AppLayout";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { StatusBadge } from "../../../components/ui/StatusBadge";
import { useTasks } from "../../../hooks/useTasks";
import { Project } from "../types";
import { Task, TaskPayload, TaskStatus } from "../../tasks/types";
import { TaskForm } from "../../tasks/components/TaskForm";
import { TaskList } from "../../tasks/components/TaskList";
import { TaskStatusFilter } from "../../tasks/components/TaskStatusFilter";

export function ProjectDetailPage() {
  const { projectId } = useParams();
  const numericProjectId = Number(projectId);
  const [project, setProject] = useState<Project | null>(null);
  const [projectError, setProjectError] = useState("");
  const [status, setStatus] = useState<TaskStatus | "">("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const { addTask, data, editTask, error, loading, removeTask } = useTasks(numericProjectId, status);

  useEffect(() => {
    async function loadProject() {
      try {
        setProject(await getProject(numericProjectId));
      } catch {
        setProjectError("Could not load this project.");
      }
    }

    if (numericProjectId) void loadProject();
  }, [numericProjectId]);

  function openCreateModal() {
    setEditingTask(undefined);
    setModalOpen(true);
  }

  function openEditModal(task: Task) {
    setEditingTask(task);
    setModalOpen(true);
  }

  async function submitTask(payload: TaskPayload) {
    if (editingTask) {
      await editTask(editingTask.id, payload);
    } else {
      await addTask(payload);
    }
    setModalOpen(false);
  }

  async function handleDelete(taskId: number) {
    if (window.confirm("Delete this task?")) {
      await removeTask(taskId);
    }
  }

  return (
    <AppLayout>
      <Link to="/dashboard" className="text-sm font-semibold text-sky">
        Back to projects
      </Link>

      {projectError && <p className="mt-4 rounded-md bg-coral/10 p-3 text-sm text-coral">{projectError}</p>}

      {project && (
        <div className="mt-4 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold text-ink">{project.title}</h1>
              <StatusBadge status={project.status} />
            </div>
            <p className="mt-2 max-w-3xl text-slate-600">{project.description || "No description yet."}</p>
          </div>
          <Button onClick={openCreateModal}>New task</Button>
        </div>
      )}

      <div className="my-6 max-w-xs">
        <TaskStatusFilter status={status} onChange={setStatus} />
      </div>

      {error && <p className="mb-4 rounded-md bg-coral/10 p-3 text-sm text-coral">{error}</p>}
      <TaskList tasks={data.results} loading={loading} onEdit={openEditModal} onDelete={handleDelete} />

      <Modal title={editingTask ? "Edit task" : "New task"} open={modalOpen} onClose={() => setModalOpen(false)}>
        <TaskForm projectId={numericProjectId} task={editingTask} onSubmit={submitTask} />
      </Modal>
    </AppLayout>
  );
}
