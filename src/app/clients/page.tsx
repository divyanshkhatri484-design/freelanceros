"use client";

import React, { useState, useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { formatCurrency, generateId } from "@/lib/utils";
import { PageContainer } from "@/components/layout";
import {
  Card, Button, Input, TextArea, Modal, Badge, Avatar, SearchInput, EmptyState, StatsCard,
} from "@/components/ui";
import { Users, Plus, Mail, Phone, Building2, DollarSign, MoreHorizontal, Pencil, Trash2, Briefcase } from "lucide-react";
import type { Client } from "@/lib/types";

export default function ClientsPage() {
  const { state, dispatch, clientInvoices, clientProjects } = useApp();
  const { addToast } = useToast();
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", notes: "", rate: 0,
  });

  const filteredClients = useMemo(() => {
    if (!search.trim()) return state.clients;
    const q = search.toLowerCase();
    return state.clients.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.company?.toLowerCase().includes(q)
    );
  }, [state.clients, search]);

  function openCreate() {
    setEditingClient(null);
    setForm({ name: "", email: "", phone: "", company: "", notes: "", rate: 0 });
    setShowModal(true);
  }

  function openEdit(client: Client) {
    setEditingClient(client);
    setForm({ name: client.name, email: client.email, phone: client.phone || "", company: client.company || "", notes: client.notes || "", rate: client.rate || 0 });
    setShowModal(true);
  }

  function handleSave() {
    if (!form.name.trim() || !form.email.trim()) {
      addToast({ type: "warning", title: "Validation Error", message: "Name and email are required." });
      return;
    }
    if (editingClient) {
      dispatch({
        type: "UPDATE_CLIENT",
        payload: { ...editingClient, ...form, updatedAt: new Date().toISOString() },
      });
      addToast({ type: "success", title: "Client Updated", message: `${form.name} has been updated.` });
    } else {
      const newClient: Client = {
        id: generateId(),
        ...form,
        currency: state.settings.currency,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        totalBilled: 0,
        activeProjects: 0,
      };
      dispatch({ type: "ADD_CLIENT", payload: newClient });
      addToast({ type: "success", title: "Client Added", message: `${form.name} has been added.` });
    }
    setShowModal(false);
  }

  function handleDelete(id: string) {
    dispatch({ type: "DELETE_CLIENT", payload: id });
    addToast({ type: "success", title: "Client Deleted", message: "Client has been removed." });
    setConfirmDelete(null);
  }

  const totalBilled = state.clients.reduce((s, c) => s + c.totalBilled, 0);

  return (
    <PageContainer
      title="Clients"
      subtitle={`${state.clients.length} total clients · ${formatCurrency(totalBilled)} billed`}
      action={
        <div className="flex items-center gap-3">
          <SearchInput value={search} onChange={setSearch} placeholder="Search clients..." />
          <Button icon={<Plus size={16} />} onClick={openCreate}>Add Client</Button>
        </div>
      }
    >
      {filteredClients.length === 0 ? (
        <EmptyState
          icon={<Users size={32} />}
          title={search ? "No clients found" : "No clients yet"}
          description={search ? "Try a different search term." : "Add your first client to start tracking projects and invoices."}
          action={!search ? <Button icon={<Plus size={16} />} onClick={openCreate}>Add Client</Button> : undefined}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredClients.map(client => {
            const invoices = clientInvoices(client.id);
            const projects = clientProjects(client.id);
            return (
              <Card key={client.id} hover className="group relative">
                <div className="flex items-start gap-4">
                  <Avatar name={client.name} size="lg" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-semibold text-surface-900 truncate">{client.name}</h3>
                      {client.company && (
                        <span className="text-xs text-surface-400 truncate">· {client.company}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-surface-400 mt-1">
                      <span className="flex items-center gap-1"><Mail size={12} />{client.email}</span>
                      {client.phone && <span className="flex items-center gap-1"><Phone size={12} />{client.phone}</span>}
                    </div>
                    {client.rate && (
                      <p className="text-xs text-surface-500 mt-2 flex items-center gap-1">
                        <DollarSign size={12} /> {formatCurrency(client.rate)}/hr
                      </p>
                    )}
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openEdit(client)} className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-surface-600">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => setConfirmDelete(client.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-surface-400 hover:text-red-500">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-4 mt-4 pt-3 border-t border-surface-100">
                  <div className="flex items-center gap-1.5 text-xs text-surface-500">
                    <Briefcase size={12} />
                    <span>{projects.length} {projects.length === 1 ? 'project' : 'projects'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-surface-500">
                    <DollarSign size={12} />
                    <span>{formatCurrency(client.totalBilled)} billed</span>
                  </div>
                  {invoices.filter(i => i.status === "overdue").length > 0 && (
                    <Badge variant="danger" size="sm">{invoices.filter(i => i.status === "overdue").length} overdue</Badge>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Create/Edit Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editingClient ? "Edit Client" : "Add Client"}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Name *" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Client name" />
            <Input label="Company" value={form.company} onChange={e => setForm(p => ({ ...p, company: e.target.value }))} placeholder="Company name" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Email *" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="client@email.com" />
            <Input label="Phone" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+1 (555) 000-0000" />
          </div>
          <Input label="Hourly Rate ($)" type="number" value={form.rate || ""} onChange={e => setForm(p => ({ ...p, rate: Number(e.target.value) }))} placeholder="85" />
          <TextArea label="Notes" value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} placeholder="Any notes about this client..." />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingClient ? "Update Client" : "Add Client"}</Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation */}
      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Delete Client?" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-surface-500">Are you sure you want to delete this client? This action cannot be undone.</p>
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setConfirmDelete(null)}>Cancel</Button>
            <Button variant="danger" onClick={() => confirmDelete && handleDelete(confirmDelete)}>Delete</Button>
          </div>
        </div>
      </Modal>
    </PageContainer>
  );
}
