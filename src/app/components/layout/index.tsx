"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import {
  LayoutDashboard, Briefcase, Users, FileText, Clock, Wallet, BarChart3, Settings,
  ChevronLeft, ChevronRight, Menu, Home,
} from "lucide-react";

interface NavItemBadge {
  count: number;
  variant: "success" | "danger" | "warning" | "info" | "default";
  pulse?: boolean;
}

const badgeColorMap: Record<string, string> = {
  success: "bg-emerald-500 text-white",
  danger: "bg-red-500 text-white",
  warning: "bg-amber-500 text-white",
  info: "bg-blue-500 text-white",
  default: "bg-surface-400 text-white",
};

function useNavBadges() {
  const { state } = useApp();

  return useMemo(() => {
    const activeProjects = state.projects.filter(p => p.status === "active").length;
    const overdueInvoices = state.invoices.filter(i => i.status === "overdue").length;
    const sentInvoices = state.invoices.filter(i => i.status === "sent").length;
    const todayEntries = state.timeEntries.filter(t => {
      const today = new Date();
      const entryDate = new Date(t.createdAt);
      return entryDate.toDateString() === today.toDateString();
    }).length;

    const badges: Record<string, NavItemBadge | undefined> = {
      "/projects": activeProjects > 0
        ? { count: activeProjects, variant: "success" }
        : undefined,
      "/clients": state.clients.length > 0
        ? { count: state.clients.length, variant: "info" }
        : undefined,
      "/invoices": overdueInvoices > 0
        ? { count: overdueInvoices, variant: "danger", pulse: true }
        : sentInvoices > 0
        ? { count: sentInvoices, variant: "warning" }
        : undefined,
      "/time": todayEntries > 0
        ? { count: todayEntries, variant: "success" }
        : undefined,
    };

    return badges;
  }, [state]);
}


// ─── Navigation Definition ─────────────────────────────────────

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { href: "/projects", label: "Projects", icon: <Briefcase size={18} /> },
  { href: "/clients", label: "Clients", icon: <Users size={18} /> },
  { href: "/invoices", label: "Invoices", icon: <FileText size={18} /> },
  { href: "/time", label: "Time", icon: <Clock size={18} /> },
  { href: "/expenses", label: "Expenses", icon: <Wallet size={18} /> },
  { href: "/insights", label: "Insights", icon: <BarChart3 size={18} /> },
  { href: "/settings", label: "Settings", icon: <Settings size={18} /> },
];

// ─── AppShell ────────────────────────────────────────────────────

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Only show the app shell for internal pages (not the landing page)
  const isLanding = pathname === "/";
  if (isLanding) return <>{children}</>;

  return (
    <AppLayout pathname={pathname}>
      {children}
    </AppLayout>
  );
}

function AppLayout({ pathname, children }: { pathname: string; children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const badges = useNavBadges();

  // Derive current page info from pathname
  const currentPage = NAV_ITEMS.find(item => pathname === item.href || pathname.startsWith(item.href + "/"));
  const pageTitle = currentPage?.label || "Dashboard";
  const pageIcon = currentPage?.icon || <LayoutDashboard size={16} />;

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-gray-950 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 flex flex-col bg-white dark:bg-gray-900 border-r border-surface-200 dark:border-surface-800 transition-all duration-300",
          collapsed ? "w-[60px]" : "w-[240px]",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* Logo */}
        <div className="flex items-center h-16 px-4 border-b border-surface-100 dark:border-surface-800">
          <Link href="/" className="flex items-center gap-2 group min-w-0">
            <div className="w-8 h-8 rounded-xl gradient-brand flex items-center justify-center shrink-0 shadow-lg shadow-brand-500/20">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            {!collapsed && (
              <span className="font-bold text-base tracking-tight truncate">
                <span className="text-surface-900 dark:text-surface-100">Freelancer</span>
                <span className="text-brand-600 dark:text-brand-400">OS</span>
              </span>
            )}
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex ml-auto p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400"
          >
            <ChevronLeft size={16} className={cn("transition-transform", collapsed && "rotate-180")} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS.map(item => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-400"
                    : "text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800",
                  collapsed && "justify-center px-2",
                )}
                title={collapsed ? item.label : undefined}
              >
                <span className="shrink-0 relative">
                  {item.icon}
                  {badges[item.href] && collapsed && (
                    <span className={cn(
                      "absolute -top-1 -right-1 w-2 h-2 rounded-full ring-1 ring-white dark:ring-gray-900",
                      badgeColorMap[badges[item.href]!.variant],
                      badges[item.href]!.pulse && "animate-pulse",
                    )} />
                  )}
                </span>
                {!collapsed && (
                  <>
                    <span className="flex-1 truncate">{item.label}</span>
                    {badges[item.href] && (
                      <span className={cn(
                        "shrink-0 min-w-[18px] h-[18px] flex items-center justify-center rounded-full text-[10px] font-semibold px-1",
                        badgeColorMap[badges[item.href]!.variant],
                      )}>
                        {badges[item.href]!.count > 99 ? "99+" : badges[item.href]!.count}
                      </span>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom - quick link to landing page */}
        {!collapsed && (
          <div className="px-3 py-3 border-t border-surface-100 dark:border-surface-800">
            <Link
              href="/"
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-surface-400 hover:text-surface-600 dark:hover:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
            >
              <Home size={14} />
              Landing Page
            </Link>
          </div>
        )}
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top header bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-surface-100 dark:border-surface-800 flex items-center px-4 lg:px-6 gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-500"
          >
            <Menu size={20} />
          </button>

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 min-w-0" aria-label="Breadcrumb">
            <Link
              href="/"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-surface-400 hover:text-surface-600 dark:hover:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors shrink-0"
            >
              <Home size={14} />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <ChevronRight size={12} className="text-surface-300 dark:text-surface-600 shrink-0" />
            <span className="flex items-center gap-1.5 text-sm font-semibold text-surface-700 dark:text-surface-300 truncate">
              {pageIcon}
              <span className="truncate">{pageTitle}</span>
            </span>
          </nav>

          <div className="flex-1" />
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

// ─── PageContainer ───────────────────────────────────────────────

interface PageContainerProps {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

export function PageContainer({ title, subtitle, action, children }: PageContainerProps) {
  return (
    <div className="max-w-7xl mx-auto">
      {(title || action) && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            {title && <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">{title}</h1>}
            {subtitle && <p className="text-sm text-surface-400 dark:text-surface-500 mt-1">{subtitle}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}

// ─── cn helper (inlined) ────────────────────────────────────────
function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
