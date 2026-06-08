"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { formatCurrency, formatPercent, formatHours, cn } from "@/lib/utils";
import { PageContainer } from "@/components/layout";
import { Card, CardHeader, CardTitle, StatsCard, Badge, Button, ProgressBar, EmptyState } from "@/components/ui";
import {
  TrendingUp, DollarSign, Briefcase, FileText, Clock,
  Users, AlertCircle, Sparkles, Activity,
} from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Area, AreaChart,
} from "recharts";

export default function DashboardPage() {
  const { state, getDashboardStats, getMonthlyRevenue, getAIInsights, getClient } = useApp();
  const { addToast } = useToast();
  const stats = getDashboardStats();
  const monthlyData = getMonthlyRevenue();
  const insights = getAIInsights();

  // Category breakdown for expenses
  const categoryTotals: Record<string, number> = {};
  state.expenses.forEach(e => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
  });
  const categoryData = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([cat, amount]) => ({ category: cat.charAt(0).toUpperCase() + cat.slice(1), amount }));

  const recentInvoices = [...state.invoices]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const upcomingDeadlines = [...state.projects]
    .filter(p => p.status === "active" && p.deadline)
    .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())
    .slice(0, 4);

  return (
    <PageContainer>
      {/* Top row: Key metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard
          title="Monthly Revenue"
          value={formatCurrency(stats.monthlyRevenue)}
          change={formatPercent(stats.revenueChange)}
          trend={stats.revenueChange >= 0 ? "up" : "down"}
          icon={<DollarSign size={18} />}
          subtitle="vs last month"
        />
        <StatsCard
          title="Active Projects"
          value={String(stats.activeProjects)}
          change={`${stats.totalClients} clients`}
          trend="up"
          icon={<Briefcase size={18} />}
        />
        <StatsCard
          title="Pending Invoices"
          value={formatCurrency(stats.pendingAmount)}
          change={`${stats.pendingInvoices} invoices`}
          trend={stats.pendingInvoices > 0 ? "up" : "down"}
          icon={<FileText size={18} />}
        />
        <StatsCard
          title="Hours This Month"
          value={formatHours(stats.hoursThisMonth * 60)}
          change={`${stats.utilizationRate}% billed`}
          trend={stats.utilizationRate >= 70 ? "up" : "down"}
          icon={<Clock size={18} />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2" padding="lg">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <Badge variant="success" size="sm">+{formatPercent(stats.revenueChange)} this month</Badge>
          </CardHeader>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                  formatter={(value: number) => [formatCurrency(value), '']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} fill="url(#revenueGrad)" />
                <Area type="monotone" dataKey="profit" stroke="#22c55e" strokeWidth={2.5} fill="url(#profitGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* AI Insights Panel */}
        <Card padding="lg">
          <CardHeader>
            <CardTitle>
              <span className="flex items-center gap-2">
                <Sparkles size={16} className="text-amber-500" />
                AI Insights
              </span>
            </CardTitle>
            <Badge variant="warning" size="sm" pulse>{insights.length} new</Badge>
          </CardHeader>
          <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
            {insights.slice(0, 4).map(insight => {
              const typeStyles = {
                warning: "border-l-2 border-red-400 bg-red-50/50",
                opportunity: "border-l-2 border-emerald-400 bg-emerald-50/50",
                tip: "border-l-2 border-blue-400 bg-blue-50/50",
                achievement: "border-l-2 border-amber-400 bg-amber-50/50",
              };
              const icons = {
                warning: <AlertCircle size={14} className="text-red-500" />,
                opportunity: <TrendingUp size={14} className="text-emerald-500" />,
                tip: <Sparkles size={14} className="text-blue-500" />,
                achievement: <Activity size={14} className="text-amber-500" />,
              };
              return (
                <div key={insight.id} className={cn("p-3 rounded-lg", typeStyles[insight.type])}>
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 shrink-0">{icons[insight.type]}</span>
                    <div>
                      <p className="text-xs font-semibold text-surface-800">{insight.title}</p>
                      <p className="text-xs text-surface-500 mt-0.5 leading-relaxed">{insight.description}</p>
                      {insight.action && (
                        <button className="text-xs font-medium text-brand-600 hover:text-brand-700 mt-1.5">
                          {insight.action} →
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Invoices */}
        <Card padding="lg">
          <CardHeader>
            <CardTitle>Recent Invoices</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => addToast({ type: "info", title: "Navigation", message: "Go to Invoices page to manage all invoices" })}>
              View all
            </Button>
          </CardHeader>
          {recentInvoices.length === 0 ? (
            <EmptyState icon={<FileText size={24} />} title="No invoices yet" description="Create your first invoice to get started." />
          ) : (
            <div className="space-y-2">
              {recentInvoices.map(inv => (
                <div key={inv.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-50 transition-colors">
                  <div>
                    <p className="text-sm font-medium text-surface-900">{inv.number}</p>
                    <p className="text-xs text-surface-400">{inv.clientName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-surface-900">{formatCurrency(inv.total, inv.currency)}</p>
                    <Badge variant={
                      inv.status === "paid" ? "success" :
                      inv.status === "overdue" ? "danger" :
                      inv.status === "sent" ? "info" : "default"
                    } size="sm">
                      {inv.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Upcoming Deadlines */}
        <Card padding="lg">
          <CardHeader>
            <CardTitle>Upcoming Deadlines</CardTitle>
            <Badge variant="warning" size="sm">{upcomingDeadlines.length} active</Badge>
          </CardHeader>
          {upcomingDeadlines.length === 0 ? (
            <EmptyState icon={<Briefcase size={24} />} title="No deadlines" description="Create a project with a deadline to track it here." />
          ) : (
            <div className="space-y-3">
              {upcomingDeadlines.map(project => {
                const deadline = new Date(project.deadline!);
                const daysLeft = Math.ceil((deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                const progress = project.budget ? Math.round((project.totalEarned / project.budget) * 100) : 0;
                return (
                  <div key={project.id} className="p-3 rounded-xl border border-surface-100 hover:bg-surface-50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="text-sm font-medium text-surface-900">{project.name}</p>
                        <p className="text-xs text-surface-400">{project.clientName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-semibold text-surface-700">{project.deadline ? new Date(project.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : ''}</p>
                        <span className={cn(
                          "text-xs font-medium",
                          daysLeft <= 7 ? "text-red-500" : daysLeft <= 14 ? "text-amber-500" : "text-emerald-500"
                        )}>
                          {daysLeft <= 0 ? "Overdue" : `${daysLeft} days left`}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <ProgressBar value={progress} size="sm" color={daysLeft <= 7 ? "warning" : "brand"} />
                      <span className="text-xs text-surface-400 shrink-0">{progress}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </div>
    </PageContainer>
  );
}
