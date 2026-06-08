"use client";

import React, { useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { formatCurrency, formatHours, cn } from "@/lib/utils";
import { PageContainer } from "@/components/layout";
import { Card, CardHeader, CardTitle, Badge, Button, StatsCard, ProgressBar } from "@/components/ui";
import {
  Sparkles, TrendingUp, AlertCircle, Lightbulb, Trophy,
  Activity, DollarSign, Users, Clock, Briefcase, Target,
  LineChart, ChevronRight,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RPie, Pie, Cell, Area, AreaChart,
} from "recharts";

export default function InsightsPage() {
  const { state, getDashboardStats, getMonthlyRevenue, getAIInsights } = useApp();
  const stats = getDashboardStats();
  const monthlyData = getMonthlyRevenue();
  const insights = getAIInsights();

  // Top clients by revenue
  const clientRevenue = useMemo(() => {
    const revenue: Record<string, number> = {};
    state.invoices.filter(i => i.status === "paid").forEach(i => {
      revenue[i.clientName] = (revenue[i.clientName] || 0) + i.total;
    });
    return Object.entries(revenue)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6)
      .map(([name, amount]) => ({ name, amount }));
  }, [state.invoices]);

  // Project profitability
  const projectProfits = useMemo(() => {
    return state.projects
      .map(p => ({ name: p.name, earned: p.totalEarned, hours: p.totalHours, hourlyRate: p.totalHours > 0 ? p.totalEarned / p.totalHours : 0 }))
      .sort((a, b) => b.earned - a.earned)
      .slice(0, 5);
  }, [state.projects]);

  // Productivity by hour
  const hourlyProductivity = useMemo(() => {
    const hours: Record<number, number> = {};
    state.timeEntries.forEach(t => {
      const h = new Date(t.startTime).getHours();
      hours[h] = (hours[h] || 0) + t.duration;
    });
    const data = [];
    for (let i = 0; i < 24; i++) {
      data.push({ hour: `${i.toString().padStart(2, "0")}:00`, minutes: hours[i] || 0 });
    }
    return data;
  }, [state.timeEntries]);

  const totalRevenue = state.invoices.filter(i => i.status === "paid").reduce((s, i) => s + i.total, 0);
  const totalExpenses = state.expenses.reduce((s, e) => s + e.amount, 0);
  const profitMargin = totalRevenue > 0 ? ((totalRevenue - totalExpenses) / totalRevenue) * 100 : 0;

  return (
    <PageContainer
      title="AI Insights"
      subtitle="Data-driven intelligence to grow your freelance business"
    >
      {/* Key metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Total Revenue" value={formatCurrency(totalRevenue)} trend="up" icon={<DollarSign size={18} />} subtitle="all time" />
        <StatsCard title="Profit Margin" value={`${profitMargin.toFixed(1)}%`} icon={<Activity size={18} />}
          change={`${formatCurrency(totalRevenue - totalExpenses)} net`} trend={profitMargin >= 50 ? "up" : "down"} />
        <StatsCard title="Avg. Hourly Rate" value={formatCurrency(state.timeEntries.filter(t => t.rate).reduce((s, t) => s + (t.rate || 0), 0) / Math.max(state.timeEntries.filter(t => t.rate).length, 1))}
          icon={<Clock size={18} />} subtitle="across all projects" />
        <StatsCard title="Active Clients" value={String(state.clients.length)} trend="up" icon={<Users size={18} />} subtitle={`${state.projects.filter(p => p.status === "active").length} active projects`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Revenue & Profit Chart */}
        <Card padding="lg" className="lg:col-span-2">
          <CardHeader>
            <CardTitle><span className="flex items-center gap-2"><LineChart size={16} /> Revenue & Profit</span></CardTitle>
          </CardHeader>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} /><stop offset="95%" stopColor="#3b82f6" stopOpacity={0} /></linearGradient>
                  <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22c55e" stopOpacity={0.15} /><stop offset="95%" stopColor="#22c55e" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} formatter={(v: number) => formatCurrency(v)} />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} fill="url(#revGrad)" name="Revenue" />
                <Area type="monotone" dataKey="profit" stroke="#22c55e" strokeWidth={2.5} fill="url(#profGrad)" name="Profit" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Top Clients */}
        <Card padding="lg">
          <CardHeader><CardTitle><span className="flex items-center gap-2"><Users size={16} /> Top Clients</span></CardTitle></CardHeader>
          <div className="h-[260px]">
            {clientRevenue.length === 0 ? (
              <div className="h-full flex items-center justify-center text-surface-400 text-sm">No data yet</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={clientRevenue} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                  <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
                  <YAxis type="category" dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} width={100} />
                  <Tooltip formatter={(v: number) => formatCurrency(v)} contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                  <Bar dataKey="amount" radius={[0, 4, 4, 0]}>
                    {clientRevenue.map((_, i) => (
                      <Cell key={i} fill={i === 0 ? "#3b82f6" : i === 1 ? "#6366f1" : i === 2 ? "#8b5cf6" : "#a78bfa"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>
      </div>

      {/* AI Insights Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <Card padding="lg">
            <CardHeader>
              <CardTitle><span className="flex items-center gap-2"><Sparkles size={16} className="text-amber-500" /> Intelligence Feed</span></CardTitle>
              <Badge variant="warning" size="sm" pulse>{insights.length} insights</Badge>
            </CardHeader>
            <div className="space-y-3">
              {insights.map(insight => {
                const typeConfig = {
                  warning: { icon: <AlertCircle size={16} />, color: "border-red-400 bg-red-50", textColor: "text-red-800", badge: "Warning" },
                  opportunity: { icon: <TrendingUp size={16} />, color: "border-emerald-400 bg-emerald-50", textColor: "text-emerald-800", badge: "Opportunity" },
                  tip: { icon: <Lightbulb size={16} />, color: "border-blue-400 bg-blue-50", textColor: "text-blue-800", badge: "Tip" },
                  achievement: { icon: <Trophy size={16} />, color: "border-amber-400 bg-amber-50", textColor: "text-amber-800", badge: "Achievement" },
                };
                const cfg = typeConfig[insight.type];
                return (
                  <div key={insight.id} className={cn("border-l-4 rounded-xl p-4 transition-colors hover:shadow-sm", cfg.color)}>
                    <div className="flex items-start gap-3">
                      <div className={cn("p-2 rounded-lg shrink-0", cfg.textColor)}>{cfg.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={cn("text-xs font-bold uppercase tracking-wider", cfg.textColor)}>{cfg.badge}</span>
                          <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full", insight.severity === "high" ? "bg-red-100 text-red-600" : insight.severity === "medium" ? "bg-amber-100 text-amber-600" : "bg-blue-100 text-blue-600")}>
                            {insight.severity}
                          </span>
                        </div>
                        <h4 className="font-semibold text-surface-900 text-sm">{insight.title}</h4>
                        <p className="text-sm text-surface-500 mt-1 leading-relaxed">{insight.description}</p>
                        {insight.action && (
                          <button className="mt-2 text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1">
                            {insight.action} <ChevronRight size={12} />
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

        <div className="space-y-6">
          {/* Productivity Heatmap */}
          <Card padding="lg">
            <CardHeader><CardTitle><span className="flex items-center gap-2"><Activity size={16} /> Peak Hours</span></CardTitle></CardHeader>
            <div className="h-[180px]">
              {hourlyProductivity.some(d => d.minutes > 0) ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={hourlyProductivity}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="hour" tick={{ fill: '#94a3b8', fontSize: 9 }} axisLine={false} tickLine={false} interval={3} />
                    <YAxis hide />
                    <Tooltip formatter={(v: number) => formatHours(v)} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                    <Bar dataKey="minutes" radius={[3, 3, 0, 0]}>
                      {hourlyProductivity.map((d, i) => (
                        <Cell key={i} fill={d.minutes > 0 ? (d.minutes > 200 ? "#3b82f6" : d.minutes > 100 ? "#60a5fa" : "#93c5fd") : "#e2e8f0"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-surface-400 text-xs">Track time to see your peak productivity hours</div>
              )}
            </div>
          </Card>

          {/* Project Profitability */}
          <Card padding="lg">
            <CardHeader><CardTitle><span className="flex items-center gap-2"><Briefcase size={16} /> Project Rates</span></CardTitle></CardHeader>
            <div className="space-y-3">
              {projectProfits.length === 0 ? (
                <p className="text-sm text-surface-400 text-center py-4">No project data yet</p>
              ) : projectProfits.map((p, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-surface-700 truncate">{p.name}</p>
                    <p className="text-[10px] text-surface-400">{formatHours(p.hours * 60)}</p>
                  </div>
                  <span className="text-xs font-semibold text-surface-900">
                    {formatCurrency(p.hourlyRate * 60, "USD")}/hr
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Tips */}
          <Card padding="lg" className="gradient-brand text-white">
            <CardHeader><CardTitle className="text-white/90"><span className="flex items-center gap-2"><Sparkles size={16} /> Pro Tip</span></CardTitle></CardHeader>
            <p className="text-sm text-white/80 leading-relaxed">
              Freelancers who send invoices within 24 hours of project completion get paid <strong className="text-white">38% faster</strong> on average.
            </p>
            <div className="mt-4 flex items-center gap-2 text-white/60 text-xs">
              <Target size={12} /> Based on 10,000+ freelancer data points
            </div>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
}
