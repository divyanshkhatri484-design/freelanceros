"use client";

import React, { useState, useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { formatCurrency, generateId, cn } from "@/lib/utils";
import { EXPENSE_CATEGORIES } from "@/lib/constants";
import { PageContainer } from "@/components/layout";
import {
  Card, Button, Input, Select, Modal, Badge, SearchInput, EmptyState, StatsCard, CardHeader, CardTitle,
} from "@/components/ui";
import { Wallet, Plus, Pencil, Trash2, Receipt, TrendingDown, PiggyBank, Monitor, Building2, Plane, UtensilsCrossed, GraduationCap, Megaphone, Zap, HeartPulse, Scale, MoreHorizontal } from "lucide-react";
import type { Expense, ExpenseCategory } from "@/lib/types";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  software: <Monitor size={16} />, hardware: <Monitor size={16} />, office: <Building2 size={16} />,
  travel: <Plane size={16} />, food: <UtensilsCrossed size={16} />, education: <GraduationCap size={16} />,
  marketing: <Megaphone size={16} />, utilities: <Zap size={16} />, healthcare: <HeartPulse size={16} />,
  taxes: <Scale size={16} />, other: <MoreHorizontal size={16} />,
};

const CATEGORY_COLORS: Record<string, string> = {
  software: "#3b82f6", hardware: "#8b5cf6", office: "#f59e0b", travel: "#06b6d4",
  food: "#ef4444", education: "#10b981", marketing: "#ec4899", utilities: "#f97316",
  healthcare: "#14b8a6", taxes: "#6b7280", other: "#94a3b8",
};

export default function ExpensesPage() {
  const { state, dispatch } = useApp();
  const { addToast } = useToast();
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [form, setForm] = useState({ description: "", amount: 0, category: "other" as ExpenseCategory, date: new Date().toISOString().split("T")[0], notes: "", taxDeductible: true });

  const month = new Date().getMonth();
  const year = new Date().getFullYear();
  const thisMonthExpenses = state.expenses.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === month && d.getFullYear() === year;
  });

  const filteredExpenses = useMemo(() => {
    let list = state.expenses;
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(e => e.description.toLowerCase().includes(q) || e.category.toLowerCase().includes(q));
    }
    return list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [state.expenses, search]);

  // Category breakdown for pie chart
  const categoryData = useMemo(() => {
    const totals: Record<string, number> = {};
    thisMonthExpenses.forEach(e => {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    });
    return Object.entries(totals).map(([cat, amount]) => ({
      name: cat.charAt(0).toUpperCase() + cat.slice(1),
      value: Math.round(amount * 100) / 100,
      color: CATEGORY_COLORS[cat] || "#94a3b8",
    }));
  }, [thisMonthExpenses]);

  // Monthly trend
  const monthlyData = useMemo(() => {
    const months: { month: string; amount: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const m = d.getMonth();
      const y = d.getFullYear();
      const amount = state.expenses
        .filter(e => new Date(e.date).getMonth() === m && new Date(e.date).getFullYear() === y)
        .reduce((s, e) => s + e.amount, 0);
      months.push({ month: d.toLocaleDateString("en-US", { month: "short" }), amount: Math.round(amount * 100) / 100 });
    }
    return months;
  }, [state.expenses]);

  const totalExpenses = state.expenses.reduce((s, e) => s + e.amount, 0);
  const taxDeductible = state.expenses.filter(e => e.taxDeductible).reduce((s, e) => s + e.amount, 0);
  const thisMonthTotal = thisMonthExpenses.reduce((s, e) => s + e.amount, 0);

  function openCreate() {
    setEditingExpense(null);
    setForm({ description: "", amount: 0, category: "other", date: new Date().toISOString().split("T")[0], notes: "", taxDeductible: true });
    setShowModal(true);
  }

  function openEdit(expense: Expense) {
    setEditingExpense(expense);
    setForm({ description: expense.description, amount: expense.amount, category: expense.category, date: expense.date, notes: expense.notes || "", taxDeductible: expense.taxDeductible });
    setShowModal(true);
  }

  function handleSave() {
    if (!form.description.trim() || form.amount <= 0) {
      addToast({ type: "warning", title: "Validation Error", message: "Description and amount are required." });
      return;
    }
    if (editingExpense) {
      dispatch({ type: "UPDATE_EXPENSE", payload: { ...editingExpense, ...form, updatedAt: new Date().toISOString() } });
      addToast({ type: "success", title: "Expense Updated", message: "Expense has been updated." });
    } else {
      dispatch({ type: "ADD_EXPENSE", payload: { id: generateId(), ...form, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } });
      addToast({ type: "success", title: "Expense Added", message: "Expense has been recorded." });
    }
    setShowModal(false);
  }

  function handleDelete(id: string) {
    dispatch({ type: "DELETE_EXPENSE", payload: id });
    addToast({ type: "success", title: "Expense Deleted", message: "Expense has been removed." });
  }

  return (
    <PageContainer
      title="Expenses"
      subtitle={`${formatCurrency(thisMonthTotal)} this month · ${formatCurrency(taxDeductible)} tax deductible`}
      action={
        <div className="flex items-center gap-3">
          <SearchInput value={search} onChange={setSearch} placeholder="Search expenses..." />
          <Button icon={<Plus size={16} />} onClick={openCreate}>Add Expense</Button>
        </div>
      }
    >
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatsCard title="Total Expenses" value={formatCurrency(totalExpenses)} icon={<Wallet size={18} />} subtitle="all time" />
        <StatsCard title="This Month" value={formatCurrency(thisMonthTotal)} icon={<TrendingDown size={18} />} subtitle={`${thisMonthExpenses.length} expenses`} />
        <StatsCard title="Tax Deductible" value={formatCurrency(taxDeductible)} icon={<PiggyBank size={18} />} subtitle={`${((taxDeductible / (totalExpenses || 1)) * 100).toFixed(0)}% of total`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Pie Chart */}
        <Card padding="lg">
          <CardHeader><CardTitle>Category Breakdown</CardTitle></CardHeader>
          {categoryData.length === 0 ? (
            <div className="h-[240px] flex items-center justify-center text-surface-400 text-sm">No expenses this month</div>
          ) : (
            <div className="h-[240px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                    {categoryData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 mt-2">
            {categoryData.map(cat => (
              <div key={cat.name} className="flex items-center gap-2 text-xs">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                <span className="text-surface-500 truncate">{cat.name}</span>
                <span className="ml-auto font-medium text-surface-700">{formatCurrency(cat.value)}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Monthly Bar Chart */}
        <Card padding="lg" className="lg:col-span-2">
          <CardHeader><CardTitle>Monthly Trend</CardTitle></CardHeader>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
                <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                  {monthlyData.map((_, i) => (
                    <Cell key={i} fill={i === monthlyData.length - 1 ? "#3b82f6" : "#93c5fd"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Expense List */}
      <Card padding="sm">
        {filteredExpenses.length === 0 ? (
          <EmptyState icon={<Receipt size={24} />} title={search ? "No expenses found" : "No expenses yet"} description={search ? "Try a different search." : "Start tracking your business expenses."}
            action={!search ? <Button icon={<Plus size={16} />} onClick={openCreate}>Add Expense</Button> : undefined} />
        ) : (
          <div className="divide-y divide-surface-100">
            {filteredExpenses.map(expense => (
              <div key={expense.id} className="flex items-center gap-4 p-4 hover:bg-surface-50 transition-colors group">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${CATEGORY_COLORS[expense.category]}18`, color: CATEGORY_COLORS[expense.category] }}>
                  {CATEGORY_ICONS[expense.category] || <Receipt size={16} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-surface-900 truncate">{expense.description}</p>
                  <div className="flex items-center gap-3 text-xs text-surface-400 mt-0.5">
                    <span>{EXPENSE_CATEGORIES.find(c => c.value === expense.category)?.label || expense.category}</span>
                    <span>{new Date(expense.date).toLocaleDateString()}</span>
                    {expense.taxDeductible && <Badge variant="success" size="sm">Tax deductible</Badge>}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold text-surface-900">{formatCurrency(expense.amount)}</p>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                  <button onClick={() => openEdit(expense)} className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400">
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => handleDelete(expense.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-surface-400 hover:text-red-500">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Expense Form Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editingExpense ? "Edit Expense" : "Add Expense"}>
        <div className="space-y-4">
          <Input label="Description *" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="What was this expense for?" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Amount *" type="number" value={form.amount || ""} onChange={e => setForm(p => ({ ...p, amount: Number(e.target.value) }))} placeholder="0.00" />
            <Input label="Date" type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
          </div>
          <Select label="Category" options={EXPENSE_CATEGORIES.map(c => ({ value: c.value, label: c.label }))} value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value as ExpenseCategory }))} />
          <Input label="Notes (optional)" value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} placeholder="Additional details..." />
          <label className="flex items-center gap-3 text-sm cursor-pointer">
            <input type="checkbox" checked={form.taxDeductible} onChange={e => setForm(p => ({ ...p, taxDeductible: e.target.checked }))}
              className="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" />
            <span className="text-surface-700">Tax deductible expense</span>
          </label>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingExpense ? "Update" : "Add Expense"}</Button>
          </div>
        </div>
      </Modal>
    </PageContainer>
  );
}
