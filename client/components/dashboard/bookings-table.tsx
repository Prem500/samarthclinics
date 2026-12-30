"use client";

import { useState } from "react";
import { Trash2, RefreshCw } from "lucide-react";

export type BookingItem = {
  _id: string;
  full_name: string;
  phoneNumber: string;
  email: string;
  age: number;
  address: string;
  date: string;
  time: string;
  message: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
};

const STATUS_OPTIONS: BookingItem["status"][] = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
];

const STATUS_STYLES: Record<BookingItem["status"], string> = {
  pending: "bg-amber-50 text-amber-800 border-amber-200",
  confirmed: "bg-[#E6EEEB] text-[#17594A] border-[#CFDAD6]",
  completed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  cancelled: "bg-stone-100 text-stone-600 border-stone-200",
};

export function BookingsTable({
  initialBookings,
  isAdmin,
}: {
  initialBookings: BookingItem[];
  isAdmin: boolean;
}) {
  const [bookings, setBookings] = useState<BookingItem[]>(initialBookings);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  async function refresh() {
    setRefreshing(true);
    setError("");
    try {
      const res = await fetch("/api/bookings", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not refresh bookings.");
        return;
      }
      setBookings(data.bookings ?? []);
    } catch {
      setError("Network error while refreshing.");
    } finally {
      setRefreshing(false);
    }
  }

  async function updateStatus(id: string, status: BookingItem["status"]) {
    setBusyId(id);
    setError("");
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to update status.");
        return;
      }
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status: data.booking.status } : b))
      );
    } catch {
      setError("Network error while updating status.");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteBooking(id: string) {
    setBusyId(id);
    setError("");
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to delete booking.");
        return;
      }
      setBookings((prev) => prev.filter((b) => b._id !== id));
    } catch {
      setError("Network error while deleting booking.");
    } finally {
      setBusyId(null);
    }
  }

  const total = bookings.length;
  const pending = bookings.filter((b) => b.status === "pending").length;
  const confirmed = bookings.filter((b) => b.status === "confirmed").length;
  const completed = bookings.filter((b) => b.status === "completed").length;

  return (
    <div className="space-y-8">
      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ["Total Bookings", total],
          ["Pending", pending],
          ["Confirmed", confirmed],
          ["Completed", completed],
        ].map(([label, value]) => (
          <div
            key={label as string}
            className="rounded-xl border border-[#DCE4E1] bg-white p-5"
          >
            <dt className="text-xs font-medium uppercase tracking-wide text-[#4D6166]">
              {label}
            </dt>
            <dd className="mt-1.5 text-2xl font-semibold text-[#14262B]">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="rounded-2xl border border-[#DCE4E1] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE4E1] px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-[#14262B]">
              Appointment Requests
            </h2>
            <p className="text-sm text-[#4D6166]">
              Live submissions from the website booking form.
            </p>
          </div>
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
        </div>

        {error && (
          <div className="mx-6 mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {bookings.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm text-[#4D6166]">
            No appointments booked yet. Bookings submitted from the landing page
            or contact page will appear here.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#DCE4E1] text-xs uppercase tracking-wide text-[#4D6166]">
                  <th className="px-6 py-3 font-medium">Patient</th>
                  <th className="px-4 py-3 font-medium">Contact</th>
                  <th className="px-4 py-3 font-medium">Slot</th>
                  <th className="px-4 py-3 font-medium">Details</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  {isAdmin && (
                    <th className="px-6 py-3 text-right font-medium">Action</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE4E1]">
                {bookings.map((b) => (
                  <tr key={b._id} className="align-top hover:bg-[#F5F8F7]">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-[#14262B]">
                        {b.full_name}
                      </p>
                      {b.age > 0 && (
                        <p className="text-xs text-[#4D6166]">Age {b.age}</p>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      {b.phoneNumber ? (
                        <a
                          href={`tel:${b.phoneNumber}`}
                          className="font-medium text-[#17594A] hover:underline"
                        >
                          {b.phoneNumber}
                        </a>
                      ) : (
                        <span className="text-xs text-[#4D6166]">—</span>
                      )}
                      {b.email && (
                        <p className="text-xs text-[#4D6166]">{b.email}</p>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-[#14262B]">{b.date}</p>
                      <p className="text-xs text-[#4D6166]">{b.time}</p>
                    </td>
                    <td className="max-w-xs px-4 py-4 text-xs text-[#4D6166]">
                      <p className="text-[#14262B]">{b.address}</p>
                      {b.message && <p className="mt-1">{b.message}</p>}
                    </td>
                    <td className="px-4 py-4">
                      <select
                        value={b.status}
                        disabled={busyId === b._id}
                        onChange={(e) =>
                          updateStatus(
                            b._id,
                            e.target.value as BookingItem["status"]
                          )
                        }
                        className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold capitalize outline-none ${STATUS_STYLES[b.status]}`}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    {isAdmin && (
                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => deleteBooking(b._id)}
                          disabled={busyId === b._id}
                          aria-label={`Delete booking for ${b.full_name}`}
                          className="inline-flex items-center justify-center rounded-md border border-red-200 p-2 text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    )}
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
