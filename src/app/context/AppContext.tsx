"use client";

import React, { createContext, useContext, useReducer, useEffect, useMemo, useCallback } from "react";
import type { AppState, AppAction, Client, Invoice, Project, TimeEntry, Expense, Settings, DashboardStats, MonthlyRevenue, Insight } from "@/lib/types";

// ─── Empty / Fresh State ────────────────────────────────────────

function createEmptyState(): AppState {
  return {
    clients: [],
    invoices: [],
    projects: [],
    timeEntries: [],
    expenses: [],
    settings: {
      fullName: "",
      email: "",
      companyName: "",
      businessAddress: "",
      currency: "USD",
      taxRate: 0,
      defaultHourlyRate: 0,
      aiEnabled: true,
      notificationsEnabled: true,
    },
  };
}

// ─── Reducer ────────────────────────────────────────────────────

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "ADD_CLIENT":
      return { ...state, clients: [...state.clients, action.payload] };
    case "UPDATE_CLIENT":
      return { ...state, clients: state.clients.map(c => c.id === action.payload.id ? action.payload : c) };
    case "DELETE_CLIENT":
      return { ...state, clients: state.clients.filter(c => c.id !== action.payload) };
    case "ADD_INVOICE":
      return { ...state, invoices: [...state.invoices, action.payload] };
    case "UPDATE_INVOICE":
      return { ...state, invoices: state.invoices.map(i => i.id === action.payload.id ? action.payload : i) };
    case "DELETE_INVOICE":
      return { ...state, invoices: state.invoices.filter(i => i.id !== action.payload) };
    case "ADD_PROJECT":
      return { ...state, projects: [...state.projects, action.payload] };
    case "UPDATE_PROJECT":
      return { ...state, projects: state.projects.map(p => p.id === action.payload.id ? action.payload : p) };
    case "DELETE_PROJECT":
      return { ...state, projects: state.projects.filter(p => p.id !== action.payload) };
    case "ADD_TIME_ENTRY":
      return { ...state, timeEntries: [...state.timeEntries, action.payload] };
    case "DELETE_TIME_ENTRY":
      return { ...state, timeEntries: state.timeEntries.filter(t => t.id !== action.payload) };
    case "ADD_EXPENSE":
      return { ...state, expenses: [...state.expenses, action.payload] };
    case "UPDATE_EXPENSE":
      return { ...state, expenses: state.expenses.map(e => e.id === action.payload.id ? action.payload : e) };
    case "DELETE_EXPENSE":
      return { ...state, expenses: state.expenses.filter(e => e.id !== action.payload) };
    case "UPDATE_SETTINGS":
      return { ...state, settings: { ...state.settings, ...action.payload } };
    case "RESET_DATA":
      return createEmptyState();
    case "LOAD_STATE":
      return action.payload;
    default:
      return state;
  }
}

// ─── Context ────────────────────────────────────────────────────

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  getDashboardStats: () => DashboardStats;
  getMonthlyRevenue: () => MonthlyRevenue[];
  getAIInsights: () => Insight[];
  clientInvoices: (clientId: string) => Invoice[];
  clientProjects: (clientId: string) => Project[];
  getClient: (clientId: string) => Client | undefined;
}

const AppContext = createContext<AppContextValue | null>(null);

function generateMonthlyRevenue(state: AppState): MonthlyRevenue[] {
  const months: MonthlyRevenue[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const m = d.getMonth();
    const y = d.getFullYear();
    const monthStr = d.toLocaleDateString("en-US", { month: "short" });

    const revenue = state.invoices
      .filter(inv => {
        const invDate = new Date(inv.paidDate || inv.createdAt);
        return invDate.getMonth() === m && invDate.getFullYear() === y && (inv.status === "paid" || inv.status === "sent");
      })
      .reduce((sum, inv) => sum + inv.total, 0);

    const expenses = state.expenses
      .filter(exp => {
        const expDate = new Date(exp.date);
        return expDate.getMonth() === m && expDate.getFullYear() === y;
      })
      .reduce((sum, exp) => sum + exp.amount, 0);

    months.push({ month: monthStr, revenue, profit: revenue - expenses });
  }
  return months;
}

function generateInsights(state: AppState): Insight[] {
  const insights: Insight[] = [];

  // Revenue trend
  const revenueData = generateMonthlyRevenue(state);
  const lastTwo = revenueData.slice(-2);
  if (lastTwo.length === 2) {
    const growth = lastTwo[1].revenue - lastTwo[0].revenue;
    if (growth < 0) {
      insights.push({
        id: "insight-1",
        type: "warning",
        severity: "medium",
        title: "Revenue Declining",
        description: `Revenue dropped from ${formatCurrency(lastTwo[0].revenue)} to ${formatCurrency(lastTwo[1].revenue)} last month. Consider reaching out to past clients or adjusting your rates.`,
        action: "View revenue report",
      });
    } else {
      insights.push({
        id: "insight-1",
        type: "achievement",
        severity: "low",
        title: "Revenue Growing",
        description: `Revenue grew by ${formatCurrency(growth)} last month. Great momentum — keep it up!`,
        action: "Explore growth opportunities",
      });
    }
  }

  // Client concentration
  const totalRevenue = state.invoices.filter(i => i.status === "paid").reduce((s, i) => s + i.total, 0);
  const clientRevenue: Record<string, number> = {};
  state.invoices.filter(i => i.status === "paid").forEach(i => {
    clientRevenue[i.clientName] = (clientRevenue[i.clientName] || 0) + i.total;
  });
  const topClient = Object.entries(clientRevenue).sort(([, a], [, b]) => b - a)[0];
  if (topClient && totalRevenue > 0) {
    const pct = (topClient[1] / totalRevenue) * 100;
    if (pct > 50) {
      insights.push({
        id: "insight-2",
        type: "warning",
        severity: "high",
        title: "High Client Concentration",
        description: `${topClient[0]} accounts for ${pct.toFixed(0)}% of your revenue. Consider diversifying to reduce risk.`,
        action: "Find new clients",
      });
    } else if (pct > 30) {
      insights.push({
        id: "insight-2",
        type: "tip",
        severity: "medium",
        title: "Client Concentration Alert",
        description: `${topClient[0]} makes up ${pct.toFixed(0)}% of revenue. Aim to keep any single client under 30%.`,
        action: "Review client portfolio",
      });
    }
  }

  // Utilization rate
  const totalMinutes = state.timeEntries.reduce((s, t) => s + t.duration, 0);
  const billableMinutes = state.timeEntries.filter(t => t.billable).reduce((s, t) => s + t.duration, 0);
  const utilization = totalMinutes > 0 ? (billableMinutes / totalMinutes) * 100 : 0;
  if (utilization < 70 && totalMinutes > 0) {
    insights.push({
      id: "insight-3",
      type: "tip",
      severity: "medium",
      title: "Improve Billable Utilization",
      description: `Your billable utilization is ${utilization.toFixed(0)}%. Industry average is 75-85%. Try to minimize non-billable admin work.`,
      action: "View time report",
    });
  } else if (utilization >= 85) {
    insights.push({
      id: "insight-3",
      type: "achievement",
      severity: "low",
      title: "Excellent Utilization",
      description: `${utilization.toFixed(0)}% billable utilization — well above the industry average. You're making efficient use of your time.`,
    });
  }

  // Overdue invoices
  const overdueCount = state.invoices.filter(i => i.status === "overdue").length;
  if (overdueCount > 0) {
    insights.push({
      id: "insight-4",
      type: "warning",
      severity: "high",
      title: `${overdueCount} Overdue Invoice${overdueCount > 1 ? "s" : ""}`,
      description: `You have ${overdueCount} overdue invoice${overdueCount > 1 ? "s" : ""}. Send a polite reminder or consider late payment terms.`,
      action: "View overdue invoices",
    });
  }

  // Tax estimation
  const totalExpenses = state.expenses.reduce((s, e) => s + e.amount, 0);
  const deductibleExpenses = state.expenses.filter(e => e.taxDeductible).reduce((s, e) => s + e.amount, 0);
  if (deductibleExpenses > 0) {
    insights.push({
      id: "insight-5",
      type: "opportunity",
      severity: "low",
      title: "Tax Deduction Opportunity",
      description: `You've tracked ${formatCurrency(deductibleExpenses)} in tax-deductible expenses. This could save you an estimated ${formatCurrency(deductibleExpenses * 0.3)} in taxes.`,
      action: "Export tax report",
    });
  }

  // Average rate comparison
  const rates = state.timeEntries.filter(t => t.rate).map(t => t.rate!);
  if (rates.length > 0) {
    const avgRate = rates.reduce((s, r) => s + r, 0) / rates.length;
    insights.push({
      id: "insight-6",
      type: "tip",
      severity: "low",
      title: "Rate Benchmark",
      description: `Your average hourly rate is ${formatCurrency(avgRate)}/hr. Freelancers with similar skills typically charge 10-15% more after 2 years of experience.`,
      action: "Review pricing strategy",
    });
  }

  // Project completion
  const activeProjects = state.projects.filter(p => p.status === "active");
  const projectsNearDeadline = activeProjects.filter(p => {
    if (!p.deadline) return false;
    return daysUntil(p.deadline) <= 14 && daysUntil(p.deadline) > 0;
  });
  if (projectsNearDeadline.length > 0) {
    insights.push({
      id: "insight-7",
      type: "tip",
      severity: "medium",
      title: "Upcoming Deadlines",
      description: `${projectsNearDeadline.length} project${projectsNearDeadline.length > 1 ? "s" : ""} are due within 2 weeks. Make sure you're on track to deliver on time.`,
      action: "View project timeline",
    });
  }

  return insights;
}

function getDashboardStatsSafely(state: AppState): DashboardStats {
  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();
  const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
  const lastMonthYear = thisMonth === 0 ? thisYear - 1 : thisYear;

  const thisMonthRevenue = state.invoices
    .filter(i => {
      const d = new Date(i.paidDate || i.createdAt);
      return d.getMonth() === thisMonth && d.getFullYear() === thisYear && (i.status === "paid" || i.status === "sent");
    })
    .reduce((s, i) => s + i.total, 0);

  const lastMonthRevenue = state.invoices
    .filter(i => {
      const d = new Date(i.paidDate || i.createdAt);
      return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear && (i.status === "paid" || i.status === "sent");
    })
    .reduce((s, i) => s + i.total, 0);

  const revenueChange = lastMonthRevenue > 0 ? ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100 : 0;

  const activeProjects = state.projects.filter(p => p.status === "active").length;
  const totalClients = state.clients.length;

  const pendingInvoices = state.invoices.filter(i => i.status === "sent" || i.status === "overdue");
  const pendingAmount = pendingInvoices.reduce((s, i) => s + i.total, 0);

  const thisMonthMinutes = state.timeEntries
    .filter(t => {
      const d = new Date(t.createdAt);
      return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
    })
    .reduce((s, t) => s + t.duration, 0);

  const billableMinutes = state.timeEntries
    .filter(t => t.billable && new Date(t.createdAt).getMonth() === thisMonth && new Date(t.createdAt).getFullYear() === thisYear)
    .reduce((s, t) => s + t.duration, 0);

  const utilizationRate = thisMonthMinutes > 0 ? Math.round((billableMinutes / thisMonthMinutes) * 100) : 0;

  return {
    monthlyRevenue: thisMonthRevenue,
    revenueChange: Math.round(revenueChange * 10) / 10,
    activeProjects,
    totalClients,
    pendingAmount,
    pendingInvoices: pendingInvoices.length,
    hoursThisMonth: Math.round(thisMonthMinutes),
    utilizationRate,
  };
}

function formatCurrency(amount: number): string {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(amount);
  } catch {
    return `$${amount.toFixed(2)}`;
  }
}

function daysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  const now = new Date();
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

const STORAGE_KEY = "freelanceros_state";

function loadState(): AppState {
  if (typeof window === "undefined") return createEmptyState();
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Validate basic structure
      if (parsed && Array.isArray(parsed.clients) && Array.isArray(parsed.invoices) && Array.isArray(parsed.projects) && Array.isArray(parsed.timeEntries) && Array.isArray(parsed.expenses) && parsed.settings) {
        return parsed as AppState;
      }
    }
  } catch {
    // ignore
  }
  return createEmptyState();
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, null, loadState);

  // Persist state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const getDashboardStats = useCallback(() => getDashboardStatsSafely(state), [state]);
  const getMonthlyRevenue = useCallback(() => generateMonthlyRevenue(state), [state]);
  const getAIInsights = useCallback(() => generateInsights(state), [state]);
  const clientInvoices = useCallback((clientId: string) => state.invoices.filter(i => i.clientId === clientId), [state]);
  const clientProjects = useCallback((clientId: string) => state.projects.filter(p => p.clientId === clientId), [state]);
  const getClient = useCallback((clientId: string) => state.clients.find(c => c.id === clientId), [state]);

  const value = useMemo(() => ({
    state,
    dispatch,
    getDashboardStats,
    getMonthlyRevenue,
    getAIInsights,
    clientInvoices,
    clientProjects,
    getClient,
  }), [state, dispatch, getDashboardStats, getMonthlyRevenue, getAIInsights, clientInvoices, clientProjects, getClient]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within an AppProvider");
  return ctx;
}
