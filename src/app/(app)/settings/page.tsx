"use client";

import { useState } from "react";
import { useToast } from "@/context/ToastContext";

const sections = [
  { id: "profile", label: "Profile", icon: "👤" },
  { id: "notifications", label: "Notifications", icon: "🔔" },
  { id: "billing", label: "Billing & Plans", icon: "💳" },
  { id: "appearance", label: "Appearance", icon: "🎨" },
];

export default function SettingsPage() {
  const { addToast } = useToast();
  const [notifications, setNotifications] = useState({
    invoicePaid: true,
    newInquiry: true,
    deadlineApproaching: true,
    weeklySummary: false,
  });
  const [compactView, setCompactView] = useState(false);

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your account preferences and configure your workspace.
        </p>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 ring-1 ring-inset ring-gray-300 transition-colors hover:bg-gray-50"
          >
            <span className="mr-1.5">{s.icon}</span>
            {s.label}
          </a>
        ))}
      </div>

      {/* Profile Section */}
      <section id="profile" className="scroll-mt-20 rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-6 py-5">
          <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
          <p className="mt-0.5 text-sm text-gray-500">Your personal information and public profile.</p>
        </div>
        <div className="space-y-6 px-6 py-6">
          <div className="flex items-center gap-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
              A
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Alex Morgan</p>
              <p className="text-xs text-gray-500">alex@freelanceros.com</p>
            </div>
            <button
              onClick={() => addToast("Photo upload coming soon", "info")}
              className="ml-auto rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 ring-1 ring-inset ring-gray-300 transition-colors hover:bg-gray-50"
            >
              Change Photo
            </button>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700">First Name</label>
              <input
                type="text"
                defaultValue="Alex"
                className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Last Name</label>
              <input
                type="text"
                defaultValue="Morgan"
                className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                defaultValue="alex@freelanceros.com"
                className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
            <button className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 ring-1 ring-inset ring-gray-300 transition-colors hover:bg-gray-50">
              Cancel
            </button>
            <button
              onClick={() => addToast("Profile saved successfully", "success")}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-dark"
            >
              Save Changes
            </button>
          </div>
        </div>
      </section>

      {/* Notifications Section */}
      <section id="notifications" className="scroll-mt-20 rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-6 py-5">
          <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
          <p className="mt-0.5 text-sm text-gray-500">Choose what notifications you receive.</p>
        </div>
        <div className="divide-y divide-gray-100 px-6">
          {(
            [
              { key: "invoicePaid" as const, label: "Invoice paid", description: "Get notified when a client pays an invoice" },
              { key: "newInquiry" as const, label: "New client inquiry", description: "Someone submits a contact form or proposal request" },
              { key: "deadlineApproaching" as const, label: "Project deadline approaching", description: "Reminder 3 days before a milestone deadline" },
              { key: "weeklySummary" as const, label: "Weekly summary", description: "A weekly roundup of your business activity" },
            ]
          ).map((item) => (
            <div key={item.label} className="flex items-center justify-between py-4">
              <div>
                <p className="text-sm font-medium text-gray-900">{item.label}</p>
                <p className="text-xs text-gray-500">{item.description}</p>
              </div>
              <button
                onClick={() => {
                  toggleNotification(item.key);
                  addToast(`${notifications[item.key] ? "Disabled" : "Enabled"}: ${item.label}`, "info");
                }}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  notifications[item.key] ? "bg-primary" : "bg-gray-200"
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
                    notifications[item.key] ? "right-0.5" : "left-0.5"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Billing Section */}
      <section id="billing" className="scroll-mt-20 rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-6 py-5">
          <h2 className="text-lg font-semibold text-gray-900">Billing & Plans</h2>
          <p className="mt-0.5 text-sm text-gray-500">Manage your subscription and payment methods.</p>
        </div>
        <div className="px-6 py-6 space-y-5">
          {/* Current Plan */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-900">Free Plan</p>
                <p className="text-xs text-gray-500">$0/month · Basic features included</p>
              </div>
              <span className="rounded-full bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/20">
                Active
              </span>
            </div>
          </div>

          {/* Pro Plan upsell */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-900">Pro Plan</p>
                <p className="text-xs text-gray-500">$29/month · AI insights, priority support, unlimited clients & projects</p>
              </div>
              <button
                onClick={async () => {
                  try {
                    addToast("Opening checkout...", "info");
                    const res = await fetch("/api/create-checkout-session", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        priceId: "price_pro",
                      }),
                    });
                    const data = await res.json();
                    if (data.url) {
                      window.location.href = data.url;
                    } else {
                      addToast("Stripe is not configured yet. Add your API keys in .env.local", "error");
                    }
                  } catch {
                    addToast("Stripe is not configured yet. Add your API keys in .env.local", "error");
                  }
                }}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-dark"
              >
                Upgrade
              </button>
            </div>
          </div>

          {/* Billing Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-5">
            <div>
              <label className="block text-sm font-medium text-gray-700">Payment Method</label>
              <p className="mt-1 text-sm text-gray-500">Manage your payment methods and billing history in the Stripe Customer Portal</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={async () => {
                  try {
                    addToast("Opening billing portal...", "info");
                    const res = await fetch("/api/create-portal-session", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ customerId: localStorage.getItem("stripeCustomerId") }),
                    });
                    const data = await res.json();
                    if (data.url) {
                      window.location.href = data.url;
                    } else {
                      addToast("Sign up for a plan first to access the billing portal", "info");
                    }
                  } catch {
                    addToast("Stripe is not configured yet. Add your API keys in .env.local", "error");
                  }
                }}
                className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 ring-1 ring-inset ring-gray-300 transition-colors hover:bg-gray-50"
              >
                Manage Billing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Appearance Section */}
      <section id="appearance" className="scroll-mt-20 rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-6 py-5">
          <h2 className="text-lg font-semibold text-gray-900">Appearance</h2>
          <p className="mt-0.5 text-sm text-gray-500">Customize your dashboard experience.</p>
        </div>
        <div className="space-y-5 px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Theme</p>
              <p className="text-xs text-gray-500">Choose between light and dark mode</p>
            </div>
            <div className="flex gap-1 rounded-lg bg-gray-100 p-1">
              {["Light", "Dark", "System"].map((t) => (
                <button
                  key={t}
                  onClick={() => addToast(`Theme set to ${t}`, "info")}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    t === "Light"
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-gray-100 pt-5">
            <div>
              <p className="text-sm font-medium text-gray-900">Compact View</p>
              <p className="text-xs text-gray-500">Reduce spacing for a denser layout</p>
            </div>
            <button
              onClick={() => {
                setCompactView(!compactView);
                addToast(`Compact view ${compactView ? "disabled" : "enabled"}`, "info");
              }}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                compactView ? "bg-primary" : "bg-gray-200"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
                  compactView ? "right-0.5" : "left-0.5"
                }`}
              />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
