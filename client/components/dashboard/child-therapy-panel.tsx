"use client";

import { useMemo, useState } from "react";
import { Plus, RefreshCw, Trash2, FileText, Search, Pencil } from "lucide-react";
import SamarthClinicForm from "@/components/childtherapyform/ChildTherapyInvestigationform";

export type ChildTherapyFormRecord = {
  _id: string;
  childName: string;
  registrationNo: string;
  date: string;
  contactNumber: string;
  values: Record<string, string>;
  createdBy: { name: string; email: string; role: "admin" | "staff" };
  updatedBy: { name: string; email: string; role: "admin" | "staff" };
  createdAt: string;
  updatedAt: string;
};

type Mode =
  | { kind: "list" }
  | { kind: "create" }
  | { kind: "edit"; record: ChildTherapyFormRecord };

export function ChildTherapyPanel({
  initialForms,
}: {
  initialForms: ChildTherapyFormRecord[];
}) {
  const [forms, setForms] = useState<ChildTherapyFormRecord[]>(initialForms);
  const [mode, setMode] = useState<Mode>({ kind: "list" });
  const [query, setQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return forms;
    return forms.filter(
      (f) =>
        f.childName.toLowerCase().includes(q) ||
        f.registrationNo.toLowerCase().includes(q) ||
        f.contactNumber.toLowerCase().includes(q)
    );
  }, [forms, query]);

  async function refresh() {
    setRefreshing(true);
    setError("");
    try {
      const res = await fetch("/api/child-therapy-forms", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to refresh forms.");
        return;
      }
      setForms(data.forms ?? []);
    } catch {
      setError("Network error while refreshing forms.");
    } finally {
      setRefreshing(false);
    }
  }

  async function handleSaveCreate(values: Record<string, string>) {
    const res = await fetch("/api/child-therapy-forms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ values }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Failed to create form.");
    }
    const created: ChildTherapyFormRecord = data.form;
    setForms((prev) => [created, ...prev]);
    setMode({ kind: "edit", record: created });
  }

  async function handleSaveEdit(id: string, values: Record<string, string>) {
    const res = await fetch(`/api/child-therapy-forms/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ values }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Failed to update form.");
    }
    const updated: ChildTherapyFormRecord = data.form;
    setForms((prev) => prev.map((f) => (f._id === id ? updated : f)));
    setMode({ kind: "edit", record: updated });
  }

  async function handleDelete(id: string) {
    setBusyId(id);
    setError("");
    try {
      const res = await fetch(`/api/child-therapy-forms/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete form.");
      }
      setForms((prev) => prev.filter((f) => f._id !== id));
      if (mode.kind === "edit" && mode.record._id === id) {
        setMode({ kind: "list" });
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete form."
      );
      throw err;
    } finally {
      setBusyId(null);
    }
  }

  if (mode.kind === "create") {
    return (
      <div className="overflow-hidden rounded-2xl border border-[#DCE4E1] bg-white">
        <SamarthClinicForm
          key="new"
          initialValues={{}}
          isExisting={false}
          onBack={() => setMode({ kind: "list" })}
          onSave={handleSaveCreate}
        />
      </div>
    );
  }

  if (mode.kind === "edit") {
    const record = mode.record;
    return (
      <div className="overflow-hidden rounded-2xl border border-[#DCE4E1] bg-white">
        <SamarthClinicForm
          key={record._id}
          initialValues={record.values}
          isExisting={true}
          onBack={() => setMode({ kind: "list" })}
          onSave={(values) => handleSaveEdit(record._id, values)}
          onDelete={() => handleDelete(record._id)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DCE4E1] bg-white p-6">
        <div>
          <h2 className="text-lg font-semibold text-[#14262B]">
            Child Therapy Investigation Forms
          </h2>
          <p className="text-sm text-[#4D6166]">
            Shared between staff and admin. Both can create, view, edit, download,
            and delete any form.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={refresh}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-md border border-[#CFDAD6] bg-white px-4 py-2 text-sm font-medium text-[#14262B] transition-colors hover:bg-[#EEF3F1] disabled:opacity-60"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => setMode({ kind: "create" })}
            className="inline-flex items-center gap-2 rounded-md bg-[#17594A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#10443A]"
          >
            <Plus className="h-4 w-4" />
            New Form
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div className="rounded-2xl border border-[#DCE4E1] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE4E1] px-6 py-4">
          <p className="text-sm font-medium text-[#4D6166]">
            {filtered.length} {filtered.length === 1 ? "form" : "forms"} saved
          </p>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4D6166]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, reg no., phone..."
              className="w-full rounded-md border border-[#CFDAD6] bg-white py-2 pl-9 pr-3 text-sm outline-none transition-colors focus:border-[#17594A] focus:ring-2 focus:ring-[#17594A]/15"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <FileText className="mx-auto h-10 w-10 text-[#9FB2AD]" />
            <p className="mt-3 text-sm font-medium text-[#14262B]">
              {query.trim()
                ? "No matching child therapy forms found."
                : "No child therapy forms saved yet."}
            </p>
            <p className="mt-1 text-sm text-[#4D6166]">
              Click &ldquo;New Form&rdquo; to fill out and save the 5-page Speech
              Therapy &amp; Parent Counselling intake form.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#DCE4E1] text-xs uppercase tracking-wide text-[#4D6166]">
                  <th className="px-6 py-3 font-medium">Child Name</th>
                  <th className="px-4 py-3 font-medium">Reg No.</th>
                  <th className="px-4 py-3 font-medium">Form Date</th>
                  <th className="px-4 py-3 font-medium">Contact</th>
                  <th className="px-4 py-3 font-medium">Last Updated</th>
                  <th className="px-6 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE4E1]">
                {filtered.map((f) => (
                  <tr key={f._id} className="hover:bg-[#F5F8F7]">
                    <td className="px-6 py-4 font-semibold text-[#14262B]">
                      {f.childName || "Untitled Child"}
                    </td>
                    <td className="px-4 py-4 text-[#4D6166]">
                      {f.registrationNo || "—"}
                    </td>
                    <td className="px-4 py-4 text-[#4D6166]">
                      {f.date || "—"}
                    </td>
                    <td className="px-4 py-4">
                      {f.contactNumber ? (
                        <a
                          href={`tel:${f.contactNumber}`}
                          className="font-medium text-[#17594A] hover:underline"
                        >
                          {f.contactNumber}
                        </a>
                      ) : (
                        <span className="text-[#4D6166]">—</span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-xs text-[#4D6166]">
                      <p className="font-medium text-[#14262B]">
                        {f.updatedBy?.name || "—"}
                        {f.updatedBy?.role ? ` (${f.updatedBy.role})` : ""}
                      </p>
                      <p>
                        {f.updatedAt
                          ? new Date(f.updatedAt).toLocaleString("en-IN", {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })
                          : ""}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setMode({ kind: "edit", record: f })}
                          className="inline-flex items-center gap-1.5 rounded-md border border-[#CFDAD6] bg-white px-3 py-1.5 text-xs font-semibold text-[#14262B] transition-colors hover:bg-[#EEF3F1]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Open
                        </button>
                        <button
                          type="button"
                          disabled={busyId === f._id}
                          onClick={() => {
                            if (
                              !window.confirm(
                                `Delete form for "${f.childName || "Untitled Child"}"?`
                              )
                            ) {
                              return;
                            }
                            handleDelete(f._id).catch(() => {});
                          }}
                          aria-label={`Delete form for ${f.childName || "child"}`}
                          className="inline-flex items-center justify-center rounded-md border border-red-200 p-1.5 text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
