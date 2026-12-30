"use client";

import { useState } from "react";
import { CalendarDays, FileText } from "lucide-react";
import {
  BookingsTable,
  type BookingItem,
} from "@/components/dashboard/bookings-table";
import {
  ChildTherapyPanel,
  type ChildTherapyFormRecord,
} from "@/components/dashboard/child-therapy-panel";

export function DashboardTabs({
  initialBookings,
  initialForms,
  isAdmin,
}: {
  initialBookings: BookingItem[];
  initialForms: ChildTherapyFormRecord[];
  isAdmin: boolean;
}) {
  const [tab, setTab] = useState<"bookings" | "child-therapy">(
    isAdmin ? "bookings" : "child-therapy"
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-[#CFDAD6]">
        <button
          type="button"
          onClick={() => setTab("child-therapy")}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
            tab === "child-therapy"
              ? "border-[#17594A] text-[#17594A]"
              : "border-transparent text-[#4D6166] hover:text-[#14262B]"
          }`}
        >
          <FileText className="h-4 w-4" />
          Child Therapy Forms ({initialForms.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("bookings")}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
            tab === "bookings"
              ? "border-[#17594A] text-[#17594A]"
              : "border-transparent text-[#4D6166] hover:text-[#14262B]"
          }`}
        >
          <CalendarDays className="h-4 w-4" />
          Appointments ({initialBookings.length})
        </button>
      </div>

      {tab === "child-therapy" ? (
        <ChildTherapyPanel initialForms={initialForms} />
      ) : (
        <BookingsTable initialBookings={initialBookings} isAdmin={isAdmin} />
      )}
    </div>
  );
}
