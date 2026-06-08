"use client";

import React, { useState, useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { formatCurrency, formatHours, generateId, formatDate, cn } from "@/lib/utils";
import { PageContainer } from "@/components/layout";
import {
  Card, Button, Input, TextArea, Select, Modal, Badge, Avatar, SearchInput, EmptyState, ProgressBar, Tabs, CardHeader, CardTitle,
} from "@/components/ui";
import { Briefcase, Plus, Pencil, Trash2, Clock, CheckCircle2, Circle, Play, Pause, } from "lucide-react";
import type { Project, Task, ProjectStatus } from "@/lib/types";

export default function ProjectsPage() {
  const { state, dispatch } = useApp();
  const { addToast } = useToast();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "", description: "", clientId: "", status: "active" as ProjectStatus,
    budget: 0, hourlyRate: 0, deadline: "", tasks: [] as Task[],
  });

  const clientOptions = state.clients.map(c => ({ value: c.id, label: c.name }));

  const filteredProjects = useMemo(() => {
    let list = state.projects;
    if (statusFilter !== "all") list = list.filter(p => p.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.clientName.toLowerCase().includes(q));
    }
    return list.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [state.projects, search, statusFilter]);

  const statusCounts = {
    all: state.projects.length,
    active: state.projects.filter(p => p.status === "active").length,
    completed: state.projects.filter(p => p.status === "completed").length,
    paused: state.projects.filter(p => p.status === "paused").length,
  };

  function openCreate() {
    setEditingProject(null);
    setForm({ name: "", description: "", clientId: "", status: "active", budget: 0, hourlyRate: 0, deadline: "", tasks: [] });
    setShowModal(true);
  }

  function openEdit(project: Project) {
    setEditingProject(project);
    setForm({
      name: project.name, description: project.description || "", clientId: project.clientId,
      status: project.status, budget: project.budget || 0, hourlyRate: project.hourlyRate || 0,
      deadline: project.deadline || "", tasks: project.tasks,
    });
    setShowModal(true);
  }

  function handleSave() {
    if (!form.name.trim() || !form.clientId) {
      addToast({ type: "warning", title: "Validation Error", message: "Project name and client are required." });
      return;
    }
    const client = state.clients.find(c => c.id === form.clientId);
    if (editingProject) {
      dispatch({
        type: "UPDATE_PROJECT",
        payload: {
          ...editingProject, ...form, clientName: client?.name || editingProject.clientName,
          updatedAt: new Date().toISOString(),
        },
      });
      addToast({ type: "success", title: "Project Updated", message: `"${form.name}" has been updated.` });
    } else {
      dispatch({
        type: "ADD_PROJECT",
        payload: {
          id: generateId(), ...form, clientName: client?.name || "Unknown",
          currency: state.settings.currency, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          totalEarned: 0, totalHours: 0,
        },
      });
      addToast({ type: "success", title: "Project Created", message: `"${form.name}" has been created.` });
    }
    setShowModal(false);
  }

  function toggleTask(project: Project, taskId: string) {
    dispatch({
      type: "UPDATE_PROJECT",
      payload: {
        ...project,
        tasks: project.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t),
        updatedAt: new Date().toISOString(),
      },
    });
  }

  function updateProjectStatus(project: Project, status: ProjectStatus) {
    dispatch({ type: "UPDATE_PROJECT", payload: { ...project, status, updatedAt: new Date().toISOString() } });
    addToast({ type: "info", title: "Status Updated", message: `"${project.name}" set to ${status}.` });
  }

  function handleDelete(id: string) {
    dispatch({ type: "DELETE_PROJECT", payload: id });
    addToast({ type: "success", title: "Project Deleted", message: "Project has been removed." });
    setConfirmDelete(null);
  }

  const StatusIcon = ({ status, project }: { status: ProjectStatus; project: Project }) => {
    const nextStatus: Record<ProjectStatus, ProjectStatus> = { active: "paused", paused: "active", completed: "active", cancelled: "active" };
    return (
      <button
        onClick={() => updateProjectStatus(project, nextStatus[status])}
        className={cn(
          "p-1.5 rounded-lg transition-colors",
          status === "active" ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100" :
          status === "paused" ? "bg-amber-50 text-amber-600 hover:bg-amber-100" :
          status === "completed" ? "bg-blue-50 text-blue-600 hover:bg-blue-100" :
          "bg-surface-100 text-surface-400 hover:bg-surface-200"
        )}
        title={`Click to ${status === "active" ? "pause" : status === "paused" ? "resume" : "reactivate"}`}
      >
        {status === "active" ? <Play size={14} /> : status === "paused" ? <Pause size={14} /> : <CheckCircle2 size={14} />}
      </button>
    );
  };

  const StatusBadge = ({ status }: { status: ProjectStatus }) => (
    <Badge variant={status === "active" ? "success" : status === "paused" ? "warning" : status === "completed" ? "info" : "default"} size="sm">
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );

  return (
    <PageContainer
      title="Projects"
      subtitle={`${statusCounts.active} active · ${statusCounts.paused} paused · ${statusCounts.completed} completed`}
      action={
        <div className="flex items-center gap-3">
          <SearchInput value={search} onChange={setSearch} placeholder="Search projects..." />
          <Button icon={<Plus size={16} />} onClick={openCreate}>New Project</Button>
        </div>
      }
    >
      <div className="mb-6">
        <Tabs
          tabs={[
            { id: "all", label: "All", count: statusCounts.all },
            { id: "active", label: "Active", count: statusCounts.active },
            { id: "paused", label: "Paused", count: statusCounts.paused },
            { id: "completed", label: "Completed", count: statusCounts.completed },
          ]}
          active={statusFilter}
          onChange={setStatusFilter}
        />
      </div>

      {filteredProjects.length === 0 ? (
        <EmptyState icon={<Briefcase size={24} />} title={search ? "No projects found" : "No projects yet"}
          description={search ? "Try a different search." : "Create your first project to start tracking work."}
          action={!search ? <Button icon={<Plus size={16} />} onClick={openCreate}>Create Project</Button> : undefined} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredProjects.map(project => {
            const completedTasks = project.tasks.filter(t => t.completed).length;
            const totalTasks = project.tasks.length;
            const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
            const budgetPct = project.budget ? Math.round((project.totalEarned / project.budget) * 100) : 0;

            return (
              <Card key={project.id} hover className="group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-semibold text-surface-900 truncate">{project.name}</h3>
                      <StatusBadge status={project.status} />
                    </div>
                    <p className="text-xs text-surface-400">{project.clientName}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <StatusIcon status={project.status} project={project} />
                    <button onClick={() => openEdit(project)} className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => setConfirmDelete(project.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-surface-400 hover:text-red-500">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {project.description && (
                  <p className="text-xs text-surface-400 mb-3 line-clamp-2">{project.description}</p>
                )}

                {/* Budget Progress */}
                {project.budget ? (
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-surface-500 mb-1">
                      <span>Budget</span>
                      <span>{formatCurrency(project.totalEarned, project.currency)} / {formatCurrency(project.budget, project.currency)}</span>
                    </div>
                    <ProgressBar value={budgetPct} size="sm" color={budgetPct >= 90 ? "warning" : "brand"} />
                  </div>
                ) : null}

                {/* Tasks */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-surface-500 mb-1">
                    <span>Tasks</span>
                    <span>{completedTasks}/{totalTasks} ({progress}%)</span>
                  </div>
                  <ProgressBar value={progress} size="sm" color={progress >= 100 ? "success" : "brand"} />
                </div>

                {/* Task list */}
                {project.tasks.length > 0 && (
                  <div className="space-y-1 mb-3">
                    {project.tasks.slice(0, 4).map(task => (
                      <div key={task.id} className="flex items-center gap-2 text-xs">
                        <button onClick={() => toggleTask(project, task.id)} className="shrink-0">
                          {task.completed
                            ? <CheckCircle2 size={12} className="text-emerald-500" />
                            : <Circle size={12} className="text-surface-300 hover:text-surface-400" />}
                        </button>
                        <span className={cn(task.completed ? "line-through text-surface-400" : "text-surface-600")}>
                          {task.name}
                        </span>
                      </div>
                    ))}
                    {project.tasks.length > 4 && (
                      <p className="text-xs text-surface-300 pl-5">+{project.tasks.length - 4} more tasks</p>
                    )}
                  </div>
                )}

                <div className="flex items-center gap-4 pt-3 border-t border-surface-100 text-xs text-surface-500">
                  <span className="flex items-center gap-1"><Clock size={12} /> {formatHours(project.totalHours * 60)}</span>
                  <span className="flex items-center gap-1">{formatCurrency(project.totalEarned, project.currency)} earned</span>
                  {project.deadline && (
                    <span className={cn(
                      "flex items-center gap-1",
                      new Date(project.deadline) < new Date() ? "text-red-500" : ""
                    )}>
                      Due {formatDate(project.deadline)}
                    </span>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Project Form Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editingProject ? "Edit Project" : "Create Project"} size="lg">
        <div className="space-y-4">
          <Input label="Project Name *" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g., Brand Redesign" />
          <TextArea label="Description" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Brief project description..." />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Client *" options={clientOptions} placeholder="Select client" value={form.clientId} onChange={e => setForm(p => ({ ...p, clientId: e.target.value }))} />
            <Select label="Status" options={[
              { value: "active", label: "Active" }, { value: "paused", label: "Paused" },
              { value: "completed", label: "Completed" }, { value: "cancelled", label: "Cancelled" },
            ]} value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value as ProjectStatus }))} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Budget ($)" type="number" value={form.budget || ""} onChange={e => setForm(p => ({ ...p, budget: Number(e.target.value) }))} placeholder="24000" />
            <Input label="Hourly Rate ($)" type="number" value={form.hourlyRate || ""} onChange={e => setForm(p => ({ ...p, hourlyRate: Number(e.target.value) }))} placeholder="85" />
          </div>
          <Input label="Deadline" type="date" value={form.deadline} onChange={e => setForm(p => ({ ...p, deadline: e.target.value }))} />

          {/* Tasks */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-surface-700">Tasks</label>
              <Button variant="ghost" size="sm" onClick={() => setForm(p => ({ ...p, tasks: [...p.tasks, { id: generateId(), name: "", completed: false, estimatedHours: 0 }] }))}>
                + Add Task
              </Button>
            </div>
            <div className="space-y-2">
              {form.tasks.map((task, idx) => (
                <div key={task.id} className="flex items-center gap-2">
                  <Input value={task.name} onChange={e => {
                    const updated = [...form.tasks];
                    updated[idx] = { ...task, name: e.target.value };
                    setForm(p => ({ ...p, tasks: updated }));
                  }} placeholder={`Task ${idx + 1}`} />
                  <button onClick={() => setForm(p => ({ ...p, tasks: p.tasks.filter(t => t.id !== task.id) }))}
                    className="p-2 text-surface-400 hover:text-red-500 shrink-0">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingProject ? "Update" : "Create Project"}</Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation */}
      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Delete Project?" size="sm">
        <p className="text-sm text-surface-500 mb-4">Are you sure you want to delete this project? This action cannot be undone.</p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setConfirmDelete(null)}>Cancel</Button>
          <Button variant="danger" onClick={() => confirmDelete && handleDelete(confirmDelete)}>Delete</Button>
        </div>
      </Modal>
    </PageContainer>
  );
}
