"use client";

import { type ReactNode, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useAppContext } from "@/context/AppContext";

interface AppShellProps {
  children: ReactNode;
}

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Clients", href: "/clients" },
  { label: "Projects", href: "/projects" },
  { label: "Invoices", href: "/invoices" },
  { label: "Settings", href: "/settings" },
];

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const { isSidebarOpen, toggleSidebar } = useAppContext();

  // Close sidebar on mobile by default when route changes
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (isMobile && isSidebarOpen) {
      toggleSidebar();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex min-h-screen">
      {/* Mobile backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 flex h-full flex-col bg-sidebar text-white transition-all duration-200 ease-in-out md:static md:z-auto ${
          isSidebarOpen ? "w-[260px]" : "w-0 md:w-0 overflow-hidden"
        }`}
      >
        <div className="flex items-center justify-between p-6">
          <span className={`text-xl font-bold ${isSidebarOpen ? "" : "md:hidden"}`}>
            FreelancerOS
          </span>
          <button
            onClick={toggleSidebar}
            className="rounded-lg p-2 text-sidebar-text transition-colors hover:bg-white/10 hover:text-white md:hidden"
            aria-label="Close sidebar"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="flex-1 px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <a
                key={item.label}
                href={item.href}
                className={`mb-0.5 block rounded-lg px-4 py-3 no-underline transition-colors ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-sidebar-text hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3 sm:px-6 sm:py-4">
          <button
            onClick={toggleSidebar}
            className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 md:hidden"
            aria-label="Toggle sidebar"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
          <h2 className="text-base font-semibold sm:text-lg">FreelancerOS</h2>
        </header>
        <div className="flex-1 bg-surface px-4 py-5 sm:px-6 sm:py-6">{children}</div>
      </main>
    </div>
  );
}
