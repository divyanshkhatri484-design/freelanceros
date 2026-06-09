"use client";

import { AppProvider } from "@/context/AppContext";
import { ToastProvider } from "@/context/ToastContext";
import { AppShell } from "@/components/layout";
import { ToastDisplay } from "@/components/ToastDisplay";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <ToastProvider>
        <AppShell>{children}</AppShell>
        <ToastDisplay />
      </ToastProvider>
    </AppProvider>
  );
}
