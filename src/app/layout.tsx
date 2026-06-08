import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { ToastProvider } from "@/context/ToastContext";
import { AppShell } from "@/components/layout";

export const metadata: Metadata = {
  title: "FreelancerOS — AI-Powered Business Platform for Freelancers",
  description: "The all-in-one intelligence platform for freelancers. Manage clients, track time, generate invoices, and get AI-powered insights to grow your business.",
  openGraph: {
    title: "FreelancerOS",
    description: "AI-Powered Business Platform for Freelancers",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <ToastProvider>
            <AppShell>{children}</AppShell>
          </ToastProvider>
        </AppProvider>
      </body>
    </html>
  );
}
