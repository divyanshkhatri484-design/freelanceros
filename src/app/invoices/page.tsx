"use client";

import React, { useState, useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { cn, formatCurrency, generateId, generateInvoiceNumber, formatDate, daysUntil } from "@/lib/utils";
import { PageContainer } from "@/components/layout";
import {
  Card, Button, Input, TextArea, Select, Modal, Badge, Table, SearchInput, EmptyState, StatsCard, Tabs,
} from "@/components/ui";
import { FileText, Plus, Send, Pencil, Trash2, DollarSign, AlertCircle } from "lucide-react";
import type { Invoice, InvoiceItem, InvoiceStatus } from "@/lib/types";

export default function InvoicesPage() {
  const { state, dispatch } = useApp();
  const { addToast } = useToast();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);

  const emptyForm = {
    clientId: "", number: generateInvoiceNumber(), items: [{ id: "item1", description: "", quantity: 1, rate: 0, amount: 0 }],
    taxRate: state.settings.taxRate, issueDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
    notes: "", status: "draft" as InvoiceStatus,
  };
  const [form, setForm] = useState(emptyForm);

  const clientOptions = state.clients.map(c => ({ value: c.id, label: `${c.name}${c.company ? ` — ${c.company}` : ''}` }));

  const filteredInvoices = useMemo(() => {
    let list = state.invoices;
    if (statusFilter !== "all") list = list.filter(i => i.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(i => i.number.toLowerCase().includes(q) || i.clientName.toLowerCase().includes(q));
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [state.invoices, search, statusFilter]);

  function openCreate() {
    setEditingInvoice(null);
    const newNum = generateInvoiceNumber();
    setForm({
      ...emptyForm,
      number: newNum,
      issueDate: new Date().toISOString().split("T")[0],
      dueDate: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
    });
    setShowModal(true);
  }

  function openEdit(invoice: Invoice) {
    setEditingInvoice(invoice);
    setForm({
      clientId: invoice.clientId,
      number: invoice.number,
      items: invoice.items,
      taxRate: invoice.taxRate,
      issueDate: invoice.issueDate,
      dueDate: invoice.dueDate,
      notes: invoice.notes || "",
      status: invoice.status,
    });
    setShowModal(true);
  }

  function addItem() {
    setForm(f => ({
      ...f,
      items: [...f.items, { id: generateId(), description: "", quantity: 1, rate: 0, amount: 0 }],
    }));
  }

  function updateItem(id: string, field: keyof InvoiceItem, value: string | number) {
    setForm(f => ({
      ...f,
      items: f.items.map(item => {
        if (item.id !== id) return item;
        const updated = { ...item, [field]: value };
        if (field === "quantity" || field === "rate") {
          updated.amount = updated.quantity * updated.rate;
        }
        return updated;
      }),
    }));
  }

  function removeItem(id: string) {
    setForm(f => ({ ...f, items: f.items.filter(i => i.id !== id) }));
  }

  const subtotal = form.items.reduce((s, i) => s + i.amount, 0);
  const taxAmount = subtotal * (form.taxRate / 100);
  const total = subtotal + taxAmount;

  function handleSave() {
    if (!form.clientId || form.items.length === 0 || form.items.some(i => !i.description)) {
      addToast({ type: "warning", title: "Validation Error", message: "Client and all line items with descriptions are required." });
      return;
    }
    const client = state.clients.find(c => c.id === form.clientId);
    if (!client) return;

    const invoiceData = {
      clientId: form.clientId,
      clientName: client.name,
      clientEmail: client.email,
      clientCompany: client.company,
      number: form.number,
      items: form.items,
      subtotal, taxRate: form.taxRate, taxAmount, total,
      currency: state.settings.currency,
      issueDate: form.issueDate,
      dueDate: form.dueDate,
      notes: form.notes,
      status: form.status,
    };

    if (editingInvoice) {
      dispatch({
        type: "UPDATE_INVOICE",
        payload: { ...editingInvoice, ...invoiceData, updatedAt: new Date().toISOString() },
      });
      addToast({ type: "success", title: "Invoice Updated", message: `Invoice #${form.number} has been updated.` });
    } else {
      const newInvoice: Invoice = {
        id: generateId(),
        ...invoiceData,
        clientAddress: "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      dispatch({ type: "ADD_INVOICE", payload: newInvoice });
      addToast({ type: "success", title: "Invoice Created", message: `Invoice #${form.number} has been created.` });
    }
    setShowModal(false);
  }

  function updateStatus(invoice: Invoice, status: InvoiceStatus) {
    dispatch({ type: "UPDATE_INVOICE", payload: { ...invoice, status, paidDate: status === "paid" ? new Date().toISOString() : invoice.paidDate, updatedAt: new Date().toISOString() } });
    addToast({ type: status === "paid" ? "success" : "info", title: "Status Updated", message: `Invoice #${invoice.number} marked as ${status}.` });
  }

  function handleDelete(id: string) {
    dispatch({ type: "DELETE_INVOICE", payload: id });
    addToast({ type: "success", title: "Invoice Deleted", message: "Invoice has been removed." });
  }

  const totalPending = state.invoices.filter(i => i.status === "sent" || i.status === "overdue").reduce((s, i) => s + i.total, 0);
  const totalOverdue = state.invoices.filter(i => i.status === "overdue").reduce((s, i) => s + i.total, 0);
  const totalPaid = state.invoices.filter(i => i.status === "paid").reduce((s, i) => s + i.total, 0);
  const statusCounts = { all: state.invoices.length, draft: state.invoices.filter(i => i.status === "draft").length, sent: state.invoices.filter(i => i.status === "sent").length, paid: state.invoices.filter(i => i.status === "paid").length, overdue: state.invoices.filter(i => i.status === "overdue").length };

  const columns = [
    { key: "number", header: "Invoice", render: (i: Invoice) => (
      <div>
        <span className="font-medium text-surface-900">{i.number}</span>
        <span className="block text-xs text-surface-400">{i.clientName}</span>
      </div>
    )},
    { key: "status", header: "Status", render: (i: Invoice) => (
      <Badge variant={i.status === "paid" ? "success" : i.status === "overdue" ? "danger" : i.status === "sent" ? "info" : "default"} size="sm">
        {i.status.charAt(0).toUpperCase() + i.status.slice(1)}
      </Badge>
    )},
    { key: "issueDate", header: "Issued", render: (i: Invoice) => <span className="text-surface-500">{formatDate(i.issueDate)}</span> },
    { key: "dueDate", header: "Due", render: (i: Invoice) => {
      const days = daysUntil(i.dueDate);
      return (
        <span className={cn(
          "text-sm", days < 0 ? "text-red-500 font-medium" : days < 7 ? "text-amber-500" : "text-surface-500"
        )}>
          {formatDate(i.dueDate)}
        </span>
      );
    }},
    { key: "total", header: "Amount", className: "text-right", render: (i: Invoice) => (
      <span className="font-semibold text-surface-900">{formatCurrency(i.total, i.currency)}</span>
    )},
    { key: "actions", header: "", className: "text-right w-24", render: (i: Invoice) => (
      <div className="flex items-center justify-end gap-1" onClick={e => e.stopPropagation()}>
        <button onClick={() => updateStatus(i, i.status === "sent" ? "paid" : i.status === "paid" ? "sent" : "sent")}
          className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-surface-600" title="Toggle paid/sent">
          {i.status === "paid" ? <Send size={14} /> : <DollarSign size={14} />}
        </button>
        <button onClick={() => openEdit(i)}
          className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-surface-600" title="Edit">
          <Pencil size={14} />
        </button>
        <button onClick={() => handleDelete(i.id)}
          className="p-1.5 rounded-lg hover:bg-red-50 text-surface-400 hover:text-red-500" title="Delete">
          <Trash2 size={14} />
        </button>
      </div>
    )},
  ];

  return (
    <PageContainer
      title="Invoices"
      subtitle={`${formatCurrency(totalPaid)} collected · ${formatCurrency(totalPending)} pending · ${formatCurrency(totalOverdue)} overdue`}
      action={
        <div className="flex items-center gap-3">
          <SearchInput value={search} onChange={setSearch} placeholder="Search invoices..." />
          <Button icon={<Plus size={16} />} onClick={openCreate}>New Invoice</Button>
        </div>
      }
    >
      {/* Tabs */}
      <div className="mb-6">
        <Tabs
          tabs={[
            { id: "all", label: "All", count: statusCounts.all },
            { id: "draft", label: "Draft", count: statusCounts.draft },
            { id: "sent", label: "Sent", count: statusCounts.sent },
            { id: "paid", label: "Paid", count: statusCounts.paid },
            { id: "overdue", label: "Overdue", count: statusCounts.overdue },
          ]}
          active={statusFilter}
          onChange={setStatusFilter}
        />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatsCard title="Total Billed" value={formatCurrency(totalPaid)} trend="up" icon={<FileText size={18} />} subtitle="paid invoices" />
        <StatsCard title="Pending" value={formatCurrency(totalPending)} trend="up" icon={<Send size={18} />} subtitle="awaiting payment" />
        <StatsCard title="Overdue" value={formatCurrency(totalOverdue)} trend={totalOverdue > 0 ? "down" : "up"} icon={<AlertCircle size={18} />} subtitle="requires attention" />
      </div>

      {/* Invoice Table */}
      <Card padding="sm">
        <Table
          columns={columns}
          data={filteredInvoices}
          keyExtractor={i => i.id}
          emptyMessage="No invoices found. Create your first invoice to get started."
        />
      </Card>

      {/* Invoice Form Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editingInvoice ? `Edit Invoice #${form.number}` : "New Invoice"} size="xl">
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Select label="Client *" options={clientOptions} placeholder="Select a client" value={form.clientId}
              onChange={e => setForm(f => ({ ...f, clientId: e.target.value }))} />
            <Input label="Invoice Number" value={form.number} onChange={e => setForm(f => ({ ...f, number: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Issue Date" type="date" value={form.issueDate} onChange={e => setForm(f => ({ ...f, issueDate: e.target.value }))} />
            <Input label="Due Date" type="date" value={form.dueDate} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} />
          </div>

          {/* Line Items */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-surface-700">Line Items</label>
              <Button variant="secondary" size="sm" onClick={addItem}>+ Add Item</Button>
            </div>
            <div className="space-y-2">
              {form.items.map((item, idx) => (
                <div key={item.id} className="flex items-start gap-2 p-3 bg-surface-50 rounded-xl">
                  <div className="flex-1">
                    <Input value={item.description} onChange={e => updateItem(item.id, "description", e.target.value)}
                      placeholder={`Item ${idx + 1} description`} />
                  </div>
                  <div className="w-20">
                    <Input type="number" value={item.quantity || ""} onChange={e => updateItem(item.id, "quantity", Number(e.target.value))} placeholder="Qty" />
                  </div>
                  <div className="w-28">
                    <Input type="number" value={item.rate || ""} onChange={e => updateItem(item.id, "rate", Number(e.target.value))} placeholder="Rate" />
                  </div>
                  <div className="w-24 pt-1.5 text-sm font-medium text-surface-700 text-right">
                    {formatCurrency(item.amount)}
                  </div>
                  {form.items.length > 1 && (
                    <button onClick={() => removeItem(item.id)} className="p-1.5 mt-1 rounded-lg hover:bg-red-50 text-surface-400 hover:text-red-500">
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="border-t border-surface-200 pt-4">
            <div className="flex justify-end space-y-1">
              <div className="w-64 space-y-1.5">
                <div className="flex justify-between text-sm"><span className="text-surface-500">Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-surface-500">Tax ({form.taxRate}%)</span><span>{formatCurrency(taxAmount)}</span></div>
                <div className="flex justify-between text-lg font-bold text-surface-900 border-t border-surface-200 pt-1.5 mt-1.5"><span>Total</span><span>{formatCurrency(total)}</span></div>
              </div>
            </div>
          </div>

          <TextArea label="Notes" value={form.notes || ""} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Payment terms, thank you notes..." />

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingInvoice ? "Update Invoice" : "Create Invoice"}</Button>
          </div>
        </div>
      </Modal>
    </PageContainer>
  );
}


