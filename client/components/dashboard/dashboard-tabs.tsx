"use client";

import { useState } from "react";
import { CalendarDays, FileText, Users } from "lucide-react";
import {
  BookingsTable,
  type BookingItem,
} from "@/components/dashboard/bookings-table";
import {
  ChildTherapyPanel,
  type ChildTherapyFormRecord,
} from "@/components/dashboard/child-therapy-panel";
import {
  UsersPanel,
  type ManagedUser,
} from "@/components/dashboard/users-panel";

export function DashboardTabs({
  initialBookings,
  initialForms,
  initialUsers,
  currentUserId,
  isAdmin,
}: {
  initialBookings: BookingItem[];
  initialForms: ChildTherapyFormRecord[];
  initialUsers: ManagedUser[];
  currentUserId: string;
  isAdmin: boolean;
}) {
  const [tab, setTab] = useState<"bookings" | "child-therapy" | "users">(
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
        {isAdmin && (
          <button
            type="button"
            onClick={() => setTab("users")}
            className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
              tab === "users"
                ? "border-[#17594A] text-[#17594A]"
                : "border-transparent text-[#4D6166] hover:text-[#14262B]"
            }`}
          >
            <Users className="h-4 w-4" />
            Staff &amp; Users ({initialUsers.length})
          </button>
        )}
      </div>

      {tab === "child-therapy" ? (
        <ChildTherapyPanel initialForms={initialForms} />
      ) : tab === "users" && isAdmin ? (
        <UsersPanel
          initialUsers={initialUsers}
          currentUserId={currentUserId}
        />
      ) : (
        <BookingsTable initialBookings={initialBookings} isAdmin={isAdmin} />
      )}
    </div>
  );
}
