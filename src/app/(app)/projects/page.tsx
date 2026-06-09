"use client";

import { useState } from "react";
import { useToast } from "@/context/ToastContext";
import { FadeIn } from "@/components/FadeIn";

interface Project {
  id: string;
  name: string;
  client: string;
  clientAvatar: string;
  status: "active" | "completed" | "paused" | "pending";
  budget: string;
  hoursUsed: number;
  hoursAllocated: number;
  deadline: string;
}

const projects: Project[] = [
  { id: "1", name: "Homepage Redesign", client: "Brightwave Studio", clientAvatar: "BS", status: "active", budget: "$18,000", hoursUsed: 64, hoursAllocated: 120, deadline: "Jun 14" },
  { id: "2", name: "Brand Identity Package", client: "Veltra Technologies", clientAvatar: "VT", status: "pending", budget: "$4,500", hoursUsed: 0, hoursAllocated: 40, deadline: "Jul 2" },
  { id: "3", name: "Mobile App UI", client: "Polaris Media Group", clientAvatar: "PM", status: "active", budget: "$24,000", hoursUsed: 128, hoursAllocated: 200, deadline: "Jul 28" },
  { id: "4", name: "SaaS Dashboard", client: "Terraform Labs", clientAvatar: "TL", status: "active", budget: "$12,000", hoursUsed: 42, hoursAllocated: 80, deadline: "Sep 10" },
  { id: "5", name: "Marketing Site", client: "Acme Corp", clientAvatar: "AC", status: "completed", budget: "$8,200", hoursUsed: 68, hoursAllocated: 70, deadline: "May 30" },
  { id: "6", name: "E-commerce Redesign", client: "Elevate Agency", clientAvatar: "EA", status: "paused", budget: "$15,500", hoursUsed: 54, hoursAllocated: 100, deadline: "TBD" },
  { id: "7", name: "Design System", client: "Basecamp Media", clientAvatar: "BM", status: "active", budget: "$9,800", hoursUsed: 22, hoursAllocated: 60, deadline: "Aug 5" },
  { id: "8", name: "Newsletter Template", client: "Nexus Creative", clientAvatar: "NC", status: "pending", budget: "$2,400", hoursUsed: 0, hoursAllocated: 16, deadline: "Jun 20" },
];

const statusStyles: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  completed: "bg-blue-50 text-blue-700 ring-blue-600/20",
  paused: "bg-amber-50 text-amber-700 ring-amber-600/20",
  pending: "bg-gray-50 text-gray-600 ring-gray-500/20",
};

export default function ProjectsPage() {
  const { addToast } = useToast();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = projects.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.client.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeCount = projects.filter((p) => p.status === "active").length;
  const totalBudget = projects
    .reduce((sum, p) => {
      const num = parseFloat(p.budget.replace(/[$,]/g, ""));
      return sum + num;
    }, 0)
    .toLocaleString("en-US", { style: "currency", currency: "USD" });
  const totalHours = projects.reduce((sum, p) => sum + p.hoursUsed, 0);
  const totalAllocated = projects.reduce((sum, p) => sum + p.hoursAllocated, 0);
  const completionRate = totalAllocated > 0
    ? Math.round((totalHours / totalAllocated) * 100)
    : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <FadeIn direction="none">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Projects</h1>
        <p className="mt-1 text-sm text-gray-500">
          Track project progress, manage budgets, and monitor deadlines.
        </p>
      </div>
      </FadeIn>

      {/* Stats */}
      <FadeIn delay={0.1} direction="none">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Projects</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{projects.length}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Active</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">{activeCount}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Budget</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{totalBudget}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Hours Logged</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{totalHours}h</p>
          <p className="text-xs text-gray-400">{completionRate}% allocated</p>
        </div>
      </div>
      </FadeIn>

      {/* Search & Filter */}
      <FadeIn delay={0.15} direction="none">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <svg
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex gap-2">
          {["all", "active", "completed", "paused", "pending"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors ${
                statusFilter === s
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white text-gray-600 ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      </FadeIn>

      {/* Projects Table */}
      <FadeIn delay={0.2} direction="none">
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-[640px] divide-y divide-gray-200 lg:min-w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Project</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Budget</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Hours</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Deadline</th>
              <th className="relative px-6 py-3.5"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((project) => {
              const progress = Math.round((project.hoursUsed / project.hoursAllocated) * 100);
              return (
                <tr key={project.id} className="transition-colors hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                        {project.clientAvatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{project.name}</p>
                        <p className="text-xs text-gray-500">{project.client}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
                        statusStyles[project.status]
                      }`}
                    >
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{project.budget}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24">
                        <div className="h-2 rounded-full bg-gray-100">
                          <div
                            className={`h-2 rounded-full ${
                              progress >= 90
                                ? "bg-red-500"
                                : progress >= 70
                                  ? "bg-amber-500"
                                  : "bg-emerald-500"
                            }`}
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">
                        {project.hoursUsed}/{project.hoursAllocated}h
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{project.deadline}</td>
                  <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => addToast(`Viewing details for ${project.name}`, "info")}
                    className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100"
                  >
                    View
                  </button>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-sm text-gray-500">
                  No projects match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      </FadeIn>
    </div>
  );
}
