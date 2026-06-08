"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { formatCurrency, formatHours, generateId, cn } from "@/lib/utils";
import { PageContainer } from "@/components/layout";
import {
  Card, Button, Input, Select, Modal, Badge, SearchInput, EmptyState, StatsCard, CardHeader, CardTitle, Tabs,
} from "@/components/ui";
import { Clock, Play, Square, Plus, Trash2, Timer, TrendingUp, DollarSign, } from "lucide-react";
import type { TimeEntry } from "@/lib/types";

function TimerWidget() {
  const { state, dispatch } = useApp();
  const { addToast } = useToast();
  const [running, setRunning] = useState(false);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState("");
  const [billable, setBillable] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const projectOptions = state.projects.filter(p => p.status === "active").map(p => ({
    value: p.id, label: `${p.name} — ${p.clientName}`,
  }));

  useEffect(() => {
    if (running && startTime) {
      intervalRef.current = setInterval(() => {
        setElapsed(Math.floor((Date.now() - startTime.getTime()) / 1000));
      }, 1000);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, startTime]);

  function startTimer() {
    if (!projectId) { addToast({ type: "warning", title: "Select a Project", message: "Choose a project to track time against." }); return; }
    setRunning(true);
    setStartTime(new Date());
    setElapsed(0);
  }

  function stopTimer() {
    if (!running || !startTime) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    const endTime = new Date();
    const durationMs = endTime.getTime() - startTime.getTime();
    const durationMinutes = Math.round(durationMs / 60000);

    if (durationMinutes >= 1 && description.trim()) {
      const project = state.projects.find(p => p.id === projectId);
      dispatch({
        type: "ADD_TIME_ENTRY",
        payload: {
          id: generateId(),
          projectId,
          projectName: project?.name || "Unknown",
          clientName: project?.clientName || "Unknown",
          description: description.trim(),
          startTime: startTime.toISOString(),
          endTime: endTime.toISOString(),
          duration: durationMinutes,
          billable,
          rate: project?.hourlyRate,
          createdAt: new Date().toISOString(),
        },
      });
      addToast({ type: "success", title: "Time Logged", message: `${formatHours(durationMinutes)} logged to ${project?.name}.` });
    } else if (durationMinutes < 1) {
      addToast({ type: "warning", title: "Too Short", message: "Time entries must be at least 1 minute." });
    }

    setRunning(false);
    setStartTime(null);
    setElapsed(0);
    setDescription("");
  }

  function formatElapsed(seconds: number) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }

  return (
    <Card padding="lg" className={cn(running && "ring-2 ring-emerald-400/50")}>
      <CardHeader>
        <CardTitle>
          <span className="flex items-center gap-2">
            <Timer size={16} className={running ? "text-emerald-500 animate-pulse" : "text-surface-400"} />
            Time Tracker
          </span>
        </CardTitle>
        {running && <Badge variant="success" pulse>Recording</Badge>}
      </CardHeader>
      <div className="space-y-4">
        <Select label="Project" options={projectOptions} placeholder={running ? "Timer running..." : "Select project"} value={projectId}
          onChange={e => setProjectId(e.target.value)} disabled={running} />
        <Input label="Description" value={description} onChange={e => setDescription(e.target.value)}
          placeholder={running ? "What are you working on?" : "What will you work on?"} />
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" checked={billable} onChange={e => setBillable(e.target.checked)}
              className="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" />
            <span className="text-surface-700">Billable</span>
          </label>
          {running && (
            <span className="text-2xl font-mono font-bold text-surface-900 tabular-nums tracking-wider">
              {formatElapsed(elapsed)}
            </span>
          )}
        </div>
        <div className="flex gap-3">
          {!running ? (
            <Button className="flex-1" icon={<Play size={16} />} onClick={startTimer} disabled={!projectId}>
              Start Timer
            </Button>
          ) : (
            <Button className="flex-1" variant="danger" icon={<Square size={16} />} onClick={stopTimer} disabled={!description.trim()}>
              Stop & Log
            </Button>
          )}
          {running && !description.trim() && (
            <p className="text-xs text-amber-500 text-center w-full">Add a description before stopping</p>
          )}
        </div>
      </div>
    </Card>
  );
}

export default function TimePage() {
  const { state, dispatch } = useApp();
  const { addToast } = useToast();
  const [search, setSearch] = useState("");

  const thisMonth = useMemo(() => {
    const m = new Date().getMonth();
    const y = new Date().getFullYear();
    return state.timeEntries.filter(t => new Date(t.createdAt).getMonth() === m && new Date(t.createdAt).getFullYear() === y);
  }, [state.timeEntries]);

  const totalMinutes = thisMonth.reduce((s, t) => s + t.duration, 0);
  const billableMinutes = thisMonth.filter(t => t.billable).reduce((s, t) => s + t.duration, 0);
  const totalEarned = thisMonth.filter(t => t.billable && t.rate).reduce((s, t) => s + (t.duration / 60) * (t.rate || 0), 0);

  const recentEntries = useMemo(() => {
    let list = state.timeEntries;
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(t => t.description.toLowerCase().includes(q) || t.projectName.toLowerCase().includes(q));
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [state.timeEntries, search]);

  function handleDelete(id: string) {
    dispatch({ type: "DELETE_TIME_ENTRY", payload: id });
    addToast({ type: "success", title: "Entry Deleted", message: "Time entry removed." });
  }

  return (
    <PageContainer
      title="Time Tracking"
      subtitle={`${formatHours(totalMinutes)} tracked this month`}
      action={<SearchInput value={search} onChange={setSearch} placeholder="Search entries..." />}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Timer Widget */}
        <TimerWidget />

        {/* Stats */}
        <div className="space-y-4">
          <StatsCard title="This Month" value={formatHours(totalMinutes)} icon={<Clock size={18} />} subtitle={`${thisMonth.length} entries`} />
          <StatsCard title="Billable Hours" value={formatHours(billableMinutes)} icon={<TrendingUp size={18} />}
            change={`${totalMinutes > 0 ? Math.round((billableMinutes / totalMinutes) * 100) : 0}% utilization`} trend="up" />
          <StatsCard title="Earned (Est.)" value={formatCurrency(totalEarned)} icon={<DollarSign size={18} />} subtitle="this month" />
        </div>

        {/* Weekly overview */}
        <Card padding="lg">
          <CardHeader><CardTitle>Weekly Breakdown</CardTitle></CardHeader>
          {(() => {
            const days: { name: string; minutes: number }[] = [];
            for (let i = 6; i >= 0; i--) {
              const d = new Date();
              d.setDate(d.getDate() - i);
              const dayStr = d.toLocaleDateString("en-US", { weekday: "short" });
              const minutes = state.timeEntries
                .filter(t => new Date(t.createdAt).toDateString() === d.toDateString())
                .reduce((s, t) => s + t.duration, 0);
              days.push({ name: dayStr, minutes });
            }
            const maxMin = Math.max(...days.map(d => d.minutes), 1);
            return (
              <div className="flex items-end justify-between gap-2 h-32 pt-4">
                {days.map(day => (
                  <div key={day.name} className="flex flex-col items-center gap-1 flex-1">
                    <span className="text-[10px] font-medium text-surface-400">{formatHours(day.minutes)}</span>
                    <div
                      className="w-full rounded-lg gradient-brand transition-all duration-300"
                      style={{ height: `${Math.max((day.minutes / maxMin) * 100, day.minutes > 0 ? 8 : 2)}%` }}
                    />
                    <span className="text-[10px] text-surface-500">{day.name}</span>
                  </div>
                ))}
              </div>
            );
          })()}
        </Card>
      </div>

      {/* Time Log */}
      <Card padding="sm">
        {recentEntries.length === 0 ? (
          <EmptyState icon={<Clock size={24} />} title="No time entries" description={search ? "Try a different search." : "Start the timer above to log your work."} />
        ) : (
          <div className="divide-y divide-surface-100">
            {recentEntries.map(entry => (
              <div key={entry.id} className="flex items-center gap-4 p-4 hover:bg-surface-50 transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
                  <Clock size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-surface-900 truncate">{entry.description}</p>
                  <div className="flex items-center gap-3 text-xs text-surface-400 mt-0.5">
                    <span>{entry.projectName}</span>
                    <span>{entry.clientName}</span>
                    {entry.billable && <Badge variant="success" size="sm">Billable</Badge>}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold text-surface-900">{formatHours(entry.duration)}</p>
                  {entry.rate && entry.billable && (
                    <p className="text-xs text-surface-400">{formatCurrency((entry.duration / 60) * entry.rate)}</p>
                  )}
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                  <button onClick={() => handleDelete(entry.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-surface-400 hover:text-red-500">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </PageContainer>
  );
}
