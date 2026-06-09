"use client";

import { useState } from "react";
import { useToast } from "@/context/ToastContext";
import { FadeIn } from "@/components/FadeIn";

interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  status: "active" | "inactive" | "lead";
  projects: number;
  revenue: string;
  lastInvoice: string;
  avatar: string;
}

const clients: Client[] = [
  { id: "1", name: "Sarah Chen", company: "Brightwave Studio", email: "sarah@brightwave.io", status: "active", projects: 3, revenue: "$12,400", lastInvoice: "Jun 2, 2026", avatar: "SC" },
  { id: "2", name: "Marcus Johnson", company: "Veltra Technologies", email: "marcus@veltra.com", status: "active", projects: 2, revenue: "$8,750", lastInvoice: "May 28, 2026", avatar: "MJ" },
  { id: "3", name: "Elena Rodriguez", company: "Nexus Creative", email: "elena@nexuscreative.co", status: "lead", projects: 0, revenue: "$0", lastInvoice: "—", avatar: "ER" },
  { id: "4", name: "James Kim", company: "Polaris Media Group", email: "james@polarismedia.com", status: "active", projects: 4, revenue: "$21,300", lastInvoice: "Jun 5, 2026", avatar: "JK" },
  { id: "5", name: "Amara Okafor", company: "Terraform Labs", email: "amara@terraformlabs.dev", status: "active", projects: 1, revenue: "$5,600", lastInvoice: "May 15, 2026", avatar: "AO" },
  { id: "6", name: "David Park", company: "Elevate Agency", email: "david@elevate.agency", status: "inactive", projects: 0, revenue: "$3,200", lastInvoice: "Mar 22, 2026", avatar: "DP" },
  { id: "7", name: "Priya Sharma", company: "Quantum Solutions", email: "priya@quantumsol.io", status: "lead", projects: 0, revenue: "$0", lastInvoice: "—", avatar: "PS" },
  { id: "8", name: "Tommy Nguyen", company: "Basecamp Media", email: "tommy@basecamp.media", status: "active", projects: 2, revenue: "$9,100", lastInvoice: "Jun 1, 2026", avatar: "TN" },
];

const statusStyles: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  inactive: "bg-gray-50 text-gray-600 ring-gray-500/20",
  lead: "bg-amber-50 text-amber-700 ring-amber-600/20",
};

export default function ClientsPage() {
  const { addToast } = useToast();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = clients.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeCount = clients.filter((c) => c.status === "active").length;
  const leadCount = clients.filter((c) => c.status === "lead").length;
  const totalRevenue = clients
    .reduce((sum, c) => {
      const num = parseFloat(c.revenue.replace(/[$,]/g, ""));
      return sum + num;
    }, 0)
    .toLocaleString("en-US", { style: "currency", currency: "USD" });

  return (
    <div className="space-y-8">
      {/* Header */}
      <FadeIn direction="none">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Clients</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your client relationships and track project engagement.
        </p>
      </div>
      </FadeIn>

      {/* Stats */}
      <FadeIn delay={0.1} direction="none">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Clients</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{clients.length}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Active</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">{activeCount}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Leads</p>
          <p className="mt-1 text-2xl font-bold text-amber-600">{leadCount}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Billed</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{totalRevenue}</p>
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
            placeholder="Search clients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex gap-2">
          {["all", "active", "inactive", "lead"].map((s) => (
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

      {/* Client Table */}
      <FadeIn delay={0.2} direction="none">
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-[640px] divide-y divide-gray-200 lg:min-w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Client</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Projects</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Revenue</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Last Invoice</th>
              <th className="relative px-6 py-3.5"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((client) => (
              <tr key={client.id} className="transition-colors hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      {client.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{client.name}</p>
                      <p className="text-xs text-gray-500">{client.company}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
                      statusStyles[client.status]
                    }`}
                  >
                    {client.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{client.projects}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{client.revenue}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{client.lastInvoice}</td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => addToast(`Viewing details for ${client.name}`, "info")}
                    className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-sm text-gray-500">
                  No clients match your search.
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
