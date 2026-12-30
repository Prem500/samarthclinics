"use client";

import { useState, type FormEvent } from "react";
import {
  UserPlus,
  RefreshCw,
  Trash2,
  KeyRound,
  Eye,
  EyeOff,
  X,
} from "lucide-react";

export type ManagedUser = {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "staff";
  phoneNumber: string;
  createdAt: string;
};

const inputClass =
  "w-full rounded-md border border-[#CFDAD6] bg-white px-3.5 py-2 text-sm text-[#14262B] outline-none transition-colors focus:border-[#17594A] focus:ring-2 focus:ring-[#17594A]/15";

const labelClass = "mb-1 block text-xs font-semibold uppercase tracking-wide text-[#4D6166]";

export function UsersPanel({
  initialUsers,
  currentUserId,
}: {
  initialUsers: ManagedUser[];
  currentUserId: string;
}) {
  const [users, setUsers] = useState<ManagedUser[]>(initialUsers);
  const [refreshing, setRefreshing] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Create form state
  const [creating, setCreating] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showCreatePass, setShowCreatePass] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    role: "staff" as "staff" | "admin",
  });

  // Edit / Password change modal state
  const [editing, setEditing] = useState<ManagedUser | null>(null);
  const [editSaving, setEditSaving] = useState(false);
  const [showEditPass, setShowEditPass] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    phoneNumber: "",
    role: "staff" as "staff" | "admin",
    password: "",
  });

  async function refresh() {
    setRefreshing(true);
    setError("");
    try {
      const res = await fetch("/api/users", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to load users.");
        return;
      }
      setUsers(data.users ?? []);
    } catch {
      setError("Network error while loading users.");
    } finally {
      setRefreshing(false);
    }
  }

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setError("");
    setNotice("");
    setCreating(true);
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create account.");
        return;
      }
      setUsers((prev) => [data.user, ...prev]);
      setNewUser({
        name: "",
        email: "",
        password: "",
        phoneNumber: "",
        role: "staff",
      });
      setShowCreateForm(false);
      setNotice(`Created ${data.user.role} account for ${data.user.email}.`);
    } catch {
      setError("Network error while creating account.");
    } finally {
      setCreating(false);
    }
  }

  function openEdit(u: ManagedUser) {
    setError("");
    setNotice("");
    setEditing(u);
    setShowEditPass(false);
    setEditForm({
      name: u.name,
      phoneNumber: u.phoneNumber,
      role: u.role,
      password: "",
    });
  }

  async function handleEdit(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setError("");
    setNotice("");
    setEditSaving(true);
    try {
      const payload: Record<string, string> = {
        name: editForm.name,
        role: editForm.role,
      };
      if (editForm.phoneNumber.trim()) {
        payload.phoneNumber = editForm.phoneNumber.trim();
      }
      if (editForm.password) {
        payload.password = editForm.password;
      }

      const res = await fetch(`/api/users/${editing._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to update account.");
        return;
      }

      setUsers((prev) =>
        prev.map((u) => (u._id === editing._id ? data.user : u))
      );
      setNotice(
        editForm.password
          ? `Updated ${data.user.email} and changed password.`
          : `Updated ${data.user.email}.`
      );
      setEditing(null);
    } catch {
      setError("Network error while updating account.");
    } finally {
      setEditSaving(false);
    }
  }

  async function handleDelete(u: ManagedUser) {
    if (!window.confirm(`Delete ${u.role} account "${u.email}"?`)) return;
    setBusyId(u._id);
    setError("");
    setNotice("");
    try {
      const res = await fetch(`/api/users/${u._id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to delete account.");
        return;
      }
      setUsers((prev) => prev.filter((item) => item._id !== u._id));
      setNotice(`Deleted ${u.email}.`);
    } catch {
      setError("Network error while deleting account.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DCE4E1] bg-white p-6">
        <div>
          <h2 className="text-lg font-semibold text-[#14262B]">
            Staff &amp; Admin Accounts
          </h2>
          <p className="text-sm text-[#4D6166]">
            Create staff accounts, change passwords, update roles, or remove
            access anytime.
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
            onClick={() => {
              setError("");
              setNotice("");
              setShowCreateForm((v) => !v);
            }}
            className="inline-flex items-center gap-2 rounded-md bg-[#17594A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#10443A]"
          >
            <UserPlus className="h-4 w-4" />
            {showCreateForm ? "Close Form" : "Add Staff / Admin"}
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

      {notice && (
        <div
          role="status"
          className="rounded-md border border-[#CFDAD6] bg-[#E6EEEB] px-4 py-3 text-sm font-medium text-[#17594A]"
        >
          {notice}
        </div>
      )}

      {showCreateForm && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-[#DCE4E1] bg-white p-6"
        >
          <h3 className="text-base font-semibold text-[#14262B]">
            Create New Account
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor="u-name" className={labelClass}>
                Full Name *
              </label>
              <input
                id="u-name"
                type="text"
                required
                value={newUser.name}
                onChange={(e) =>
                  setNewUser((p) => ({ ...p, name: e.target.value }))
                }
                placeholder="e.g. Riya Sharma"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="u-email" className={labelClass}>
                Email *
              </label>
              <input
                id="u-email"
                type="email"
                required
                value={newUser.email}
                onChange={(e) =>
                  setNewUser((p) => ({ ...p, email: e.target.value }))
                }
                placeholder="staff2@samarthclinic.life"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="u-pass" className={labelClass}>
                Password * (min 6)
              </label>
              <div className="relative">
                <input
                  id="u-pass"
                  type={showCreatePass ? "text" : "password"}
                  required
                  minLength={6}
                  value={newUser.password}
                  onChange={(e) =>
                    setNewUser((p) => ({ ...p, password: e.target.value }))
                  }
                  placeholder="Enter password"
                  className={`${inputClass} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowCreatePass((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4D6166] hover:text-[#14262B]"
                >
                  {showCreatePass ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="u-phone" className={labelClass}>
                Phone (optional)
              </label>
              <input
                id="u-phone"
                type="tel"
                value={newUser.phoneNumber}
                onChange={(e) =>
                  setNewUser((p) => ({ ...p, phoneNumber: e.target.value }))
                }
                placeholder="10-digit mobile"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="u-role" className={labelClass}>
                Role *
              </label>
              <select
                id="u-role"
                value={newUser.role}
                onChange={(e) =>
                  setNewUser((p) => ({
                    ...p,
                    role: e.target.value as "staff" | "admin",
                  }))
                }
                className={inputClass}
              >
                <option value="staff">Staff</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={creating}
                className="w-full rounded-md bg-[#17594A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#10443A] disabled:opacity-60"
              >
                {creating ? "Creating..." : "Create Account"}
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="rounded-2xl border border-[#DCE4E1] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#DCE4E1] text-xs uppercase tracking-wide text-[#4D6166]">
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Phone</th>
                <th className="px-6 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE4E1]">
              {users.map((u) => {
                const isSelf = u._id === currentUserId;
                return (
                  <tr key={u._id} className="hover:bg-[#F5F8F7]">
                    <td className="px-6 py-4 font-semibold text-[#14262B]">
                      {u.name || "—"}
                      {isSelf && (
                        <span className="ml-2 text-xs font-normal text-[#4D6166]">
                          (you)
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-[#4D6166]">{u.email}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${
                          u.role === "admin"
                            ? "bg-[#14262B] text-white"
                            : "bg-[#E6EEEB] text-[#17594A]"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-[#4D6166]">
                      {u.phoneNumber || "—"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(u)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-[#CFDAD6] bg-white px-3 py-1.5 text-xs font-semibold text-[#14262B] transition-colors hover:bg-[#EEF3F1]"
                        >
                          <KeyRound className="h-3.5 w-3.5" />
                          Edit / Password
                        </button>
                        <button
                          type="button"
                          disabled={isSelf || busyId === u._id}
                          onClick={() => handleDelete(u)}
                          title={
                            isSelf
                              ? "You cannot delete your own account"
                              : `Delete ${u.email}`
                          }
                          aria-label={`Delete ${u.email}`}
                          className="inline-flex items-center justify-center rounded-md border border-red-200 p-1.5 text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit / Password Change Modal */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#DCE4E1] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-[#14262B]">
                  Edit Account
                </h3>
                <p className="text-sm text-[#4D6166]">{editing.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Close"
                className="rounded-md p-1 text-[#4D6166] hover:bg-[#EEF3F1]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleEdit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="e-name" className={labelClass}>
                  Full Name
                </label>
                <input
                  id="e-name"
                  type="text"
                  required
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, name: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="e-phone" className={labelClass}>
                  Phone
                </label>
                <input
                  id="e-phone"
                  type="tel"
                  value={editForm.phoneNumber}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, phoneNumber: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="e-role" className={labelClass}>
                  Role
                </label>
                <select
                  id="e-role"
                  value={editForm.role}
                  disabled={editing._id === currentUserId}
                  onChange={(e) =>
                    setEditForm((p) => ({
                      ...p,
                      role: e.target.value as "staff" | "admin",
                    }))
                  }
                  className={`${inputClass} disabled:opacity-60`}
                >
                  <option value="staff">Staff</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label htmlFor="e-pass" className={labelClass}>
                  New Password (leave blank to keep current)
                </label>
                <div className="relative">
                  <input
                    id="e-pass"
                    type={showEditPass ? "text" : "password"}
                    minLength={6}
                    value={editForm.password}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, password: e.target.value }))
                    }
                    placeholder="Min 6 characters"
                    className={`${inputClass} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowEditPass((v) => !v)}
                    aria-label="Toggle password visibility"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4D6166] hover:text-[#14262B]"
                  >
                    {showEditPass ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-md border border-[#CFDAD6] bg-white px-4 py-2 text-sm font-medium text-[#14262B] hover:bg-[#EEF3F1]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={editSaving}
                  className="rounded-md bg-[#17594A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#10443A] disabled:opacity-60"
                >
                  {editSaving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
