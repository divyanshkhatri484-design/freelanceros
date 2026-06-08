"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { PageContainer } from "@/components/layout";
import { Card, CardHeader, CardTitle, Button, Input, TextArea, Select } from "@/components/ui";
import { CURRENCIES } from "@/lib/types";
import { User, Bell, Palette, Database, RefreshCw, Download, Upload } from "lucide-react";

const SETTINGS_SECTIONS = [
  { id: "profile", label: "Profile", icon: <User size={16} /> },
  { id: "preferences", label: "Preferences", icon: <Palette size={16} /> },
  { id: "notifications", label: "Notifications", icon: <Bell size={16} /> },
  { id: "data", label: "Data", icon: <Database size={16} /> },
];

export default function SettingsPage() {
  const { state, dispatch } = useApp();
  const { addToast } = useToast();
  const [activeSection, setActiveSection] = useState("profile");
  const [saving, setSaving] = useState(false);

  const { settings } = state;

  function updateSettings(updates: Partial<typeof settings>) {
    dispatch({ type: "UPDATE_SETTINGS", payload: updates });
  }

  function saveSettings() {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      addToast({ type: "success", title: "Settings Saved", message: "Your preferences have been updated." });
    }, 600);
  }

  function exportData() {
    try {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `freelanceros-backup-${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      addToast({ type: "success", title: "Data Exported", message: "Your data has been downloaded as a JSON file." });
    } catch {
      addToast({ type: "error", title: "Export Failed", message: "Could not export data. Please try again." });
    }
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!confirm("This will replace all your current data with the imported data. Are you sure?")) {
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const parsed = JSON.parse(text);

        // Validate basic structure
        if (!parsed.clients || !parsed.invoices || !parsed.projects || !parsed.timeEntries || !parsed.expenses || !parsed.settings) {
          addToast({ type: "error", title: "Invalid File", message: "The selected file doesn't contain valid FreelancerOS data." });
          return;
        }

        dispatch({ type: "LOAD_STATE", payload: parsed });
        addToast({ type: "success", title: "Data Imported", message: `${parsed.clients.length} clients, ${parsed.invoices.length} invoices, and more imported successfully.` });
      } catch {
        addToast({ type: "error", title: "Import Failed", message: "Could not parse the file. Make sure it's a valid JSON backup." });
      }
    };

    reader.onerror = () => {
      addToast({ type: "error", title: "Import Failed", message: "Could not read the file. Please try again." });
    };

    reader.readAsText(file);

    // Reset the input so the same file can be re-imported
    e.target.value = "";
  }

  function resetData() {
    if (confirm("This will reset all your data and load sample data. Are you sure?")) {
      dispatch({ type: "RESET_DATA" });
      addToast({ type: "info", title: "Data Cleared", message: "All data has been cleared." });
    }
  }

  return (
    <PageContainer title="Settings" subtitle="Manage your account and preferences">
      <div className="flex gap-8">
        {/* Side navigation */}
        <div className="w-56 shrink-0 space-y-1">
          {SETTINGS_SECTIONS.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeSection === section.id
                  ? "bg-brand-50 text-brand-700 border border-brand-100"
                  : "text-surface-500 hover:text-surface-700 hover:bg-surface-50 border border-transparent"
              }`}
            >
              {section.icon}
              {section.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 max-w-2xl space-y-6">
          {activeSection === "profile" && (
            <>
              <Card padding="lg">
                <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Full Name" value={settings.fullName} onChange={e => updateSettings({ fullName: e.target.value })} />
                    <Input label="Email" type="email" value={settings.email} onChange={e => updateSettings({ email: e.target.value })} />
                  </div>
                  <Input label="Company Name" value={settings.companyName} onChange={e => updateSettings({ companyName: e.target.value })} />
                  <TextArea label="Business Address" value={settings.businessAddress} onChange={e => updateSettings({ businessAddress: e.target.value })} />
                </div>
              </Card>
              <div className="flex justify-end">
                <Button onClick={saveSettings} loading={saving}>Save Changes</Button>
              </div>
            </>
          )}

          {activeSection === "preferences" && (
            <>
              <Card padding="lg">
                <CardHeader><CardTitle>Business Preferences</CardTitle></CardHeader>
                <div className="space-y-4">
                  <Select label="Default Currency" options={CURRENCIES.map(c => ({ value: c.code, label: `${c.symbol} ${c.name} (${c.code})` }))}
                    value={settings.currency} onChange={e => updateSettings({ currency: e.target.value })} />
                  <Input label="Default Tax Rate (%)" type="number" value={settings.taxRate} onChange={e => updateSettings({ taxRate: Number(e.target.value) })} />
                  <Input label="Default Hourly Rate ($)" type="number" value={settings.defaultHourlyRate} onChange={e => updateSettings({ defaultHourlyRate: Number(e.target.value) })} />
                  <div className="flex items-center justify-between p-3 rounded-xl bg-amber-50 border border-amber-200">
                    <div>
                      <p className="text-sm font-medium text-amber-800">AI-Powered Insights</p>
                      <p className="text-xs text-amber-600">Get intelligent suggestions about pricing, client concentration, and tax opportunities.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" checked={settings.aiEnabled} onChange={e => updateSettings({ aiEnabled: e.target.checked })} className="sr-only peer" />
                      <div className="w-11 h-6 bg-surface-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
                    </label>
                  </div>
                </div>
              </Card>
              <div className="flex justify-end">
                <Button onClick={saveSettings} loading={saving}>Save Preferences</Button>
              </div>
            </>
          )}

          {activeSection === "notifications" && (
            <Card padding="lg">
              <CardHeader><CardTitle>Notification Preferences</CardTitle></CardHeader>
              <div className="space-y-4">
                {[
                  { label: "Invoice Reminders", desc: "Get notified when invoices are due or overdue", key: "notificationsEnabled" as const },
                  { label: "Payment Confirmations", desc: "Notify when a client marks an invoice as paid", key: "notificationsEnabled" as const },
                  { label: "Weekly Summary", desc: "Receive a weekly email with your business performance", key: "notificationsEnabled" as const },
                  { label: "AI Insight Alerts", desc: "Get notified when new business insights are available", key: "notificationsEnabled" as const },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-50 transition-colors">
                    <div>
                      <p className="text-sm font-medium text-surface-700">{item.label}</p>
                      <p className="text-xs text-surface-400">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-surface-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
                    </label>
                  </div>
                ))}
              </div>
              <div className="flex justify-end mt-4">
                <Button onClick={saveSettings} loading={saving}>Save Preferences</Button>
              </div>
            </Card>
          )}

          {activeSection === "data" && (
            <Card padding="lg">
              <CardHeader><CardTitle>Data Management</CardTitle></CardHeader>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-surface-50 border border-surface-200">
                  <h4 className="font-medium text-surface-900 text-sm mb-1">Storage</h4>
                  <p className="text-xs text-surface-400 mb-3">All data is stored locally in your browser. No data is sent to any server.</p>
                  <div className="flex items-center gap-2 text-sm text-surface-500">
                    <Database size={14} />
                    <span>Local Storage • ~{Math.round(new Blob([JSON.stringify(state)]).size / 1024)} KB used</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button icon={<Download size={14} />} onClick={exportData}>
                    Export Data
                  </Button>
                  <div>
                    <Button
                      variant="secondary"
                      icon={<Upload size={14} />}
                      onClick={() => document.getElementById("import-file-input")?.click()}
                    >
                      Import Data
                    </Button>
                    <input
                      id="import-file-input"
                      type="file"
                      accept=".json"
                      className="hidden"
                      onChange={handleImport}
                    />
                  </div>
                </div>                  <Button variant="secondary" icon={<RefreshCw size={14} />} onClick={resetData}>
                    Clear All Data
                  </Button>

                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-700">
                  <strong>⚠ Note:</strong> Data is stored in browser localStorage. Clearing your browser data will remove all app data. Export important information regularly.
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </PageContainer>
  );
}
