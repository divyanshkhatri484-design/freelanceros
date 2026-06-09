"use client";

import { useToast } from "@/context/ToastContext";
import { FadeIn } from "@/components/FadeIn";

const stats = [
  { label: "Revenue", value: "$24,800", change: "+12.5%", trend: "up" as const },
  { label: "Active Projects", value: "8", change: "+2", trend: "up" as const },
  { label: "Clients", value: "14", change: "+1", trend: "up" as const },
  { label: "Hours Tracked", value: "186", change: "-3.2%", trend: "down" as const },
];

const recentActivity = [
  { action: "Invoice #1042 paid", detail: "$3,200 · Acme Corp", time: "2m ago" },
  { action: "Project milestone completed", detail: "Homepage redesign · Phase 2", time: "1h ago" },
  { action: "New client added", detail: "Brightwave Studio", time: "3h ago" },
  { action: "Timesheet submitted", detail: "24h this week", time: "5h ago" },
  { action: "Proposal sent", detail: "Brand identity package · $4,500", time: "1d ago" },
];

const quickActions = [
  { label: "New Invoice", icon: "💰", color: "bg-blue-50 text-blue-700 hover:bg-blue-100", href: "/invoices" },
  { label: "Track Time", icon: "⏱️", color: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100", href: "/projects" },
  { label: "Add Client", icon: "👤", color: "bg-violet-50 text-violet-700 hover:bg-violet-100", href: "/clients" },
  { label: "New Project", icon: "📋", color: "bg-amber-50 text-amber-700 hover:bg-amber-100", href: "/projects" },
];

const upcomingDeadlines = [
  { task: "Homepage redesign delivery", date: "Jun 14", priority: "high" as const },
  { task: "Q2 financial report", date: "Jun 18", priority: "medium" as const },
  { task: "Client onboarding call", date: "Jun 20", priority: "low" as const },
];

export default function DashboardPage() {
  const { addToast } = useToast();

  return (
    <div className="space-y-8">
      {/* Header */}
      <FadeIn direction="none" className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Welcome back, Alex 👋</h1>
          <p className="mt-1 text-sm text-gray-500">
            Here&apos;s what&apos;s happening with your business today.
          </p>
        </div>
        <button
          onClick={() => addToast("Dashboard refreshed successfully", "success")}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          Refresh Data
        </button>
      </FadeIn>

      {/* Stats Grid */}
      <FadeIn delay={0.1} direction="none">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
            <div className="mt-2 flex items-baseline gap-2">
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                  stat.trend === "up"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>
      </FadeIn>

      {/* Main grid */}
      <FadeIn delay={0.2} direction="none">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          <div className="mt-4 divide-y divide-gray-100">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start justify-between py-3 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.action}</p>
                  <p className="mt-0.5 text-xs text-gray-500">{item.detail}</p>
                </div>
                <span className="ml-4 shrink-0 text-xs text-gray-400">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {quickActions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  className={`flex flex-col items-center gap-2 rounded-lg p-4 text-center text-sm font-medium transition-all ${action.color}`}
                >
                  <span className="text-2xl">{action.icon}</span>
                  {action.label}
                </a>
              ))}
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">Upcoming Deadlines</h2>
            <div className="mt-4 space-y-3">
              {upcomingDeadlines.map((item) => (
                <div key={item.task} className="flex items-center gap-3">
                  <div
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                      item.priority === "high"
                        ? "bg-red-500"
                        : item.priority === "medium"
                          ? "bg-amber-500"
                          : "bg-emerald-500"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900">{item.task}</p>
                    <p className="text-xs text-gray-500">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </FadeIn>

    </div>
  );
}
