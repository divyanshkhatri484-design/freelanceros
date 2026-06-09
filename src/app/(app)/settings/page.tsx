"use client";

import { useState } from "react";
import { useToast } from "@/context/ToastContext";

const SUBSCRIPTION_KEY = "uropaySubscription";

interface Subscription {
  orderId: string;
  activatedAt: number;
  expiresAt: number;
  status: "active" | "pending" | "expired";
}

function loadSubscription(): Subscription | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SUBSCRIPTION_KEY);
    if (!raw) return null;
    const sub = JSON.parse(raw) as Subscription;
    // Auto-expire if past expiry
    if (sub.status === "active" && Date.now() > sub.expiresAt) {
      sub.status = "expired";
      localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(sub));
    }
    return sub;
  } catch {
    return null;
  }
}

function saveSubscription(sub: Subscription) {
  localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(sub));
}

type BillingStep =
  | { step: "idle" }
  | { step: "loading" }
  | {
      step: "payment_pending";
      orderId: string;
      qrCode: string;
      upiString: string;
      amount: string;
      merchantOrderId: string;
    }
  | { step: "verifying"; orderId: string }
  | { step: "active"; orderId: string; expiresAt: number }
  | { step: "error"; message: string };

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
  const [billingState, setBillingState] = useState<BillingStep>({ step: "idle" });
  const [utrInput, setUtrInput] = useState("");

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

          {/* Pro Plan */}
          <ProPlanCard
            billingState={billingState}
            setBillingState={setBillingState}
            addToast={addToast}
          />

          {/* Subscription Status */}
          <SubscriptionStatusCard addToast={addToast} />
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

function ProPlanCard({
  billingState,
  setBillingState,
  addToast,
}: {
  billingState: BillingStep;
  setBillingState: (state: BillingStep) => void;
  addToast: (message: string, type: "success" | "error" | "info") => void;
}) {
  const [utrInput, setUtrInput] = useState("");
  const [copied, setCopied] = useState(false);

  const handleUpgrade = async () => {
    setBillingState({ step: "loading" });
    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId: "price_pro" }),
      });
      const data = await res.json();
      if (data.qrCode) {
        setBillingState({
          step: "payment_pending",
          orderId: data.orderId,
          qrCode: data.qrCode,
          upiString: data.upiString,
          amount: data.amount,
          merchantOrderId: data.merchantOrderId,
        });
      } else {
        setBillingState({
          step: "error",
          message: data.error || "Failed to generate payment. Check API keys.",
        });
      }
    } catch {
      setBillingState({
        step: "error",
        message: "UroPay is not configured yet. Add your API keys in .env.local",
      });
    }
  };

  const handleVerifyPayment = async () => {
    if (!utrInput.trim()) {
      addToast("Please enter the UPI Reference Number (UTR) from your payment", "info");
      return;
    }
    if (billingState.step !== "payment_pending") return;
    setBillingState({ step: "verifying", orderId: billingState.orderId });
    try {
      const res = await fetch("/api/verify-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: billingState.orderId,
          referenceNumber: utrInput.trim(),
        }),
      });
      const data = await res.json();
      if (data.verified) {
        // Mark subscription active for 30 days
        const now = Date.now();
        const expiresAt = now + 30 * 24 * 60 * 60 * 1000;
        saveSubscription({
          orderId: billingState.orderId,
          activatedAt: now,
          expiresAt,
          status: "active",
        });
        setBillingState({ step: "active", orderId: billingState.orderId, expiresAt });
        addToast("Payment submitted! Subscription activated for 30 days.", "success");
      } else {
        addToast(data.error || "Verification failed", "error");
      }
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : "Failed to verify payment. Please contact support.";
      setBillingState({ step: "error", message: msg });
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Render based on state
  if (billingState.step === "active") {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-900">Pro Plan</p>
            <p className="text-xs text-gray-500">
              Active until{" "}
              {new Date(billingState.expiresAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
            Active
          </span>
        </div>
      </div>
    );
  }

  if (billingState.step === "payment_pending") {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-900">Complete Payment</p>
            <p className="text-xs text-gray-500">
              Pay ₹{billingState.amount} via any UPI app
            </p>
          </div>
          <button
            onClick={() => {
              setBillingState({ step: "idle" });
              setUtrInput("");
            }}
            className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            Cancel
          </button>
        </div>

        {/* QR Code */}
        <div className="flex justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={billingState.qrCode}
            alt="UPI QR Code"
            className="h-48 w-48 rounded-lg border border-gray-200"
          />
        </div>

        {/* UPI ID */}
        <div className="rounded-lg bg-gray-50 p-3 text-center">
          <p className="text-xs text-gray-500 mb-1">Or pay to this UPI ID:</p>
          <div className="flex items-center justify-center gap-2">
            <code className="text-sm font-mono text-gray-900 break-all">
              {billingState.upiString.split("?pa=")[1]?.split("&")[0] || billingState.upiString}
            </code>
            <button
              onClick={() =>
                copyToClipboard(
                  billingState.upiString.split("?pa=")[1]?.split("&")[0] ||
                    billingState.upiString
                )
              }
              className="text-xs text-primary hover:text-primary-dark transition-colors"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4 space-y-3">
          <p className="text-sm font-medium text-gray-700">
            After paying, enter the UPI Reference Number (UTR) here:
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={utrInput}
              onChange={(e) => setUtrInput(e.target.value)}
              placeholder="e.g., 280836361135"
              className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              onClick={handleVerifyPayment}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-dark"
            >
              Verify
            </button>
          </div>
          <p className="text-xs text-gray-400">
            The UTR is a 12-digit reference number shown in your UPI app after
            successful payment.
          </p>
        </div>
      </div>
    );
  }

  if (billingState.step === "verifying") {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex items-center justify-center gap-3 py-4">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-gray-600">Verifying your payment...</p>
        </div>
      </div>
    );
  }

  if (billingState.step === "error") {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-red-800">Pro Plan</p>
            <p className="text-xs text-red-600">{billingState.message}</p>
          </div>
          <button
            onClick={() => {
              setBillingState({ step: "idle" });
              setUtrInput("");
            }}
            className="rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-300 transition-colors hover:bg-red-50"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Idle or Loading state
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-900">Pro Plan</p>
          <p className="text-xs text-gray-500">
            ₹2,500/month · AI insights, priority support, unlimited clients &
            projects
          </p>
        </div>
        <button
          onClick={handleUpgrade}
          disabled={billingState.step === "loading"}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {billingState.step === "loading" ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Generating...
            </>
          ) : (
            "Upgrade"
          )}
        </button>
      </div>
    </div>
  );
}

function SubscriptionStatusCard({
  addToast,
}: {
  addToast: (message: string, type: "success" | "error" | "info") => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [checking, setChecking] = useState(false);
  const [status, setStatus] = useState<{
    orderStatus: string;
    subscriptionStatus: string;
  } | null>(null);

  const sub = loadSubscription();

  const handleCheckStatus = async () => {
    if (!sub) {
      addToast("No subscription found. Upgrade to Pro first.", "info");
      return;
    }
    setChecking(true);
    try {
      const res = await fetch("/api/create-portal-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerId: sub.orderId }),
      });
      const data = await res.json();
      setStatus({
        orderStatus: data.orderStatus,
        subscriptionStatus: data.status,
      });
      addToast(
        data.message || "Subscription status checked",
        data.hasSubscription ? "success" : "info"
      );
    } catch {
      addToast("Failed to check subscription status", "error");
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="border-t border-gray-100 pt-5">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
      >
        <span className={expanded ? "rotate-90" : ""}>&#9654;</span>
        Subscription Details
      </button>

      {expanded && (
        <div className="mt-4 space-y-4">
          {sub ? (
            <div className="rounded-lg bg-gray-50 p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Order ID</span>
                <span className="text-gray-900 font-mono text-xs">
                  {sub.orderId.slice(0, 20)}...
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Status</span>
                <span
                  className={`font-medium ${
                    sub.status === "active"
                      ? "text-green-600"
                      : sub.status === "expired"
                        ? "text-red-600"
                        : "text-yellow-600"
                  }`}
                >
                  {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                </span>
              </div>
              {sub.status === "active" && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Expires</span>
                  <span className="text-gray-900">
                    {new Date(sub.expiresAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
              )}
              <button
                onClick={handleCheckStatus}
                disabled={checking}
                className="w-full mt-2 rounded-lg bg-white px-3 py-2 text-xs font-medium text-gray-700 ring-1 ring-inset ring-gray-300 transition-colors hover:bg-gray-100 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {checking ? (
                  <>
                    <div className="h-3 w-3 animate-spin rounded-full border-2 border-gray-500 border-t-transparent" />
                    Checking...
                  </>
                ) : (
                  "Refresh Status"
                )}
              </button>
              {status && (
                <div className="text-xs text-gray-500 pt-1">
                  UroPay: {status.orderStatus} · Sub: {status.subscriptionStatus}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-lg bg-gray-50 p-4 text-center">
              <p className="text-sm text-gray-500">
                No subscription yet. Upgrade to Pro to get started.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
