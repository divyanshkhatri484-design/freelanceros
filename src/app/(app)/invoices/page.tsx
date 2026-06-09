"use client";

import { useState } from "react";
import { useToast } from "@/context/ToastContext";
import { FadeIn } from "@/components/FadeIn";

interface Invoice {
  id: string;
  number: string;
  client: string;
  clientAvatar: string;
  amount: string;
  status: "paid" | "pending" | "overdue" | "draft";
  issued: string;
  due: string;
}

const invoices: Invoice[] = [
  { id: "1", number: "INV-1042", client: "Brightwave Studio", clientAvatar: "BS", amount: "$3,200", status: "paid", issued: "Jun 1, 2026", due: "Jun 15, 2026" },
  { id: "2", number: "INV-1041", client: "Polaris Media Group", clientAvatar: "PM", amount: "$5,600", status: "pending", issued: "May 28, 2026", due: "Jun 12, 2026" },
  { id: "3", number: "INV-1040", client: "Veltra Technologies", clientAvatar: "VT", amount: "$2,800", status: "overdue", issued: "Apr 15, 2026", due: "May 15, 2026" },
  { id: "4", number: "INV-1039", client: "Terraform Labs", clientAvatar: "TL", amount: "$4,100", status: "paid", issued: "May 20, 2026", due: "Jun 3, 2026" },
  { id: "5", number: "INV-1038", client: "Basecamp Media", clientAvatar: "BM", amount: "$1,950", status: "pending", issued: "May 22, 2026", due: "Jun 5, 2026" },
  { id: "6", number: "INV-1037", client: "Elevate Agency", clientAvatar: "EA", amount: "$3,200", status: "draft", issued: "—", due: "—" },
  { id: "7", number: "INV-1036", client: "Acme Corp", clientAvatar: "AC", amount: "$8,200", status: "paid", issued: "May 10, 2026", due: "May 24, 2026" },
  { id: "8", number: "INV-1035", client: "Brightwave Studio", clientAvatar: "BS", amount: "$1,500", status: "overdue", issued: "Mar 1, 2026", due: "Mar 15, 2026" },
];

const statusStyles: Record<string, string> = {
  paid: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
  overdue: "bg-red-50 text-red-700 ring-red-600/20",
  draft: "bg-gray-50 text-gray-600 ring-gray-500/20",
};

export default function InvoicesPage() {
  const { addToast } = useToast();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = invoices.filter((inv) => {
    const matchesSearch =
      inv.number.toLowerCase().includes(search.toLowerCase()) ||
      inv.client.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalOutstanding = invoices
    .filter((inv) => inv.status === "pending" || inv.status === "overdue")
    .reduce((sum, inv) => {
      const num = parseFloat(inv.amount.replace(/[$,]/g, ""));
      return sum + num;
    }, 0)
    .toLocaleString("en-US", { style: "currency", currency: "USD" });

  const totalPaid = invoices
    .filter((inv) => inv.status === "paid")
    .reduce((sum, inv) => {
      const num = parseFloat(inv.amount.replace(/[$,]/g, ""));
      return sum + num;
    }, 0)
    .toLocaleString("en-US", { style: "currency", currency: "USD" });

  const overdueCount = invoices.filter((inv) => inv.status === "overdue").length;
  const pendingCount = invoices.filter((inv) => inv.status === "pending").length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <FadeIn direction="none">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Invoices</h1>
        <p className="mt-1 text-sm text-gray-500">
          Create, send, and track invoices all in one place.
        </p>
      </div>
      </FadeIn>

      {/* Stats */}
      <FadeIn delay={0.1} direction="none">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Invoices</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{invoices.length}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Paid</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">{totalPaid}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Outstanding</p>
          <p className="mt-1 text-2xl font-bold text-amber-600">{totalOutstanding}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Needs Attention</p>
          <p className="mt-1 text-2xl font-bold text-red-600">{overdueCount} overdue</p>
          <p className="text-xs text-gray-400">{pendingCount} pending</p>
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
            placeholder="Search invoices..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex gap-2">
          {["all", "paid", "pending", "overdue", "draft"].map((s) => (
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

      {/* Invoices Table */}
      <FadeIn delay={0.2} direction="none">
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-[640px] divide-y divide-gray-200 lg:min-w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Invoice</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Client</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Amount</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Issued</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Due</th>
              <th className="relative px-6 py-3.5"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((inv) => (
              <tr key={inv.id} className="transition-colors hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{inv.number}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                      {inv.clientAvatar}
                    </div>
                    <span className="text-sm text-gray-700">{inv.client}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{inv.amount}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
                      statusStyles[inv.status]
                    }`}
                  >
                    {inv.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{inv.issued}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{inv.due}</td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => addToast(`Viewing invoice ${inv.number} for ${inv.client}`, "info")}
                    className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-sm text-gray-500">
                  No invoices match your search.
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
