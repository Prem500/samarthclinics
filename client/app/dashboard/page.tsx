import Link from "next/link";
import { redirect } from "next/navigation";
import { Schibsted_Grotesk } from "next/font/google";
import { ShieldCheck, Users } from "lucide-react";
import { getSession } from "@/lib/session";
import { connectDB } from "@/lib/mongodb";
import { Booking } from "@/lib/models/Booking";
import { ChildTherapyForm } from "@/lib/models/ChildTherapyForm";
import { User } from "@/lib/models/User";
import { LogoutButton } from "@/components/auth/logout-button";
import { DashboardTabs } from "@/components/dashboard/dashboard-tabs";
import type { BookingItem } from "@/components/dashboard/bookings-table";
import type { ChildTherapyFormRecord } from "@/components/dashboard/child-therapy-panel";
import type { ManagedUser } from "@/components/dashboard/users-panel";

const font = Schibsted_Grotesk({ subsets: ["latin"] });

function formatDate(value: unknown): string {
  if (!value) return "";
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).slice(0, 10);
}

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const isAdmin = session.role === "admin";

  await connectDB();
  const [docs, formDocs, userDocs] = await Promise.all([
    Booking.find().sort({ createdAt: -1 }).limit(200).lean(),
    ChildTherapyForm.find().sort({ updatedAt: -1 }).limit(200).lean(),
    isAdmin
      ? User.find({ role: { $in: ["admin", "staff"] } }, { password: 0 })
          .sort({ createdAt: -1 })
          .lean()
      : Promise.resolve([]),
  ]);

  const initialUsers: ManagedUser[] = userDocs.map((u) => {
    const raw = u as unknown as Record<string, unknown>;
    const phone = typeof raw.phoneNumber === "string" ? raw.phoneNumber : "";
    return {
      _id: String(raw._id),
      name:
        typeof raw.name === "string" && raw.name
          ? raw.name
          : typeof raw.full_name === "string"
            ? raw.full_name
            : "",
      email: typeof raw.email === "string" ? raw.email : "",
      role: raw.role === "admin" ? "admin" : "staff",
      phoneNumber: phone.startsWith("auto_") ? "" : phone,
      createdAt: raw.createdAt
        ? new Date(raw.createdAt as string | Date).toISOString()
        : "",
    };
  });

  const initialBookings: BookingItem[] = docs.map((b) => {
    const raw = b as unknown as Record<string, unknown>;
    return {
      _id: String(raw._id),
      full_name:
        typeof raw.full_name === "string" && raw.full_name
          ? raw.full_name
          : "Patient",
      phoneNumber: typeof raw.phoneNumber === "string" ? raw.phoneNumber : "",
      email: typeof raw.email === "string" ? raw.email : "",
      age: typeof raw.age === "number" ? raw.age : 0,
      address: typeof raw.address === "string" ? raw.address : "",
      date: formatDate(raw.date),
      time: typeof raw.time === "string" ? raw.time : "",
      message: typeof raw.message === "string" ? raw.message : "",
      status:
        raw.status === "confirmed" ||
        raw.status === "completed" ||
        raw.status === "cancelled"
          ? raw.status
          : "pending",
      createdAt: raw.createdAt
        ? new Date(raw.createdAt as string | Date).toISOString()
        : "",
    };
  });

  const initialForms: ChildTherapyFormRecord[] = formDocs.map((f) => {
    const raw = f as unknown as Record<string, unknown>;
    const rawValues =
      raw.values && typeof raw.values === "object" && !Array.isArray(raw.values)
        ? (raw.values as Record<string, string>)
        : {};
    const createdBy = (raw.createdBy as ChildTherapyFormRecord["createdBy"]) ?? {
      name: "",
      email: "",
      role: "staff",
    };
    const updatedBy = (raw.updatedBy as ChildTherapyFormRecord["updatedBy"]) ?? {
      name: "",
      email: "",
      role: "staff",
    };
    return {
      _id: String(raw._id),
      childName: typeof raw.childName === "string" ? raw.childName : "",
      registrationNo:
        typeof raw.registrationNo === "string" ? raw.registrationNo : "",
      date: typeof raw.date === "string" ? raw.date : "",
      contactNumber:
        typeof raw.contactNumber === "string" ? raw.contactNumber : "",
      values: rawValues,
      createdBy: {
        name: String(createdBy.name ?? ""),
        email: String(createdBy.email ?? ""),
        role: createdBy.role === "admin" ? "admin" : "staff",
      },
      updatedBy: {
        name: String(updatedBy.name ?? ""),
        email: String(updatedBy.email ?? ""),
        role: updatedBy.role === "admin" ? "admin" : "staff",
      },
      createdAt: raw.createdAt
        ? new Date(raw.createdAt as string | Date).toISOString()
        : "",
      updatedAt: raw.updatedAt
        ? new Date(raw.updatedAt as string | Date).toISOString()
        : "",
    };
  });

  return (
    <div
      className={`${font.className} min-h-screen bg-[#EEF3F1] text-[#14262B]`}
    >
      <header className="border-b border-[#DCE4E1] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="leading-tight">
            <span className="block text-lg font-bold tracking-tight">
              Samarth Clinic
            </span>
            <span className="block text-[11px] text-[#17594A]">
              {isAdmin ? "Admin Panel" : "Staff Panel"}
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="hidden text-sm text-[#4D6166] hover:text-[#17594A] sm:inline"
            >
              View Website
            </Link>
            <span className="hidden rounded-full bg-[#E6EEEB] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#17594A] sm:inline-block">
              {session.role}
            </span>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-5 py-10 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-[#DCE4E1] bg-white p-6 sm:p-8">
          <div>
            <p className="text-sm font-semibold text-[#17594A]">
              {isAdmin ? "Full Clinic Administration" : "Staff Portal Access"}
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">
              Welcome, {session.name}
            </h1>
            <p className="mt-1 text-sm text-[#4D6166]">{session.email}</p>
          </div>
          <div className="rounded-xl bg-[#E6EEEB] p-3 text-[#17594A]">
            {isAdmin ? (
              <ShieldCheck className="h-6 w-6" />
            ) : (
              <Users className="h-6 w-6" />
            )}
          </div>
        </div>

        <DashboardTabs
          initialBookings={initialBookings}
          initialForms={initialForms}
          initialUsers={initialUsers}
          currentUserId={session.userId}
          isAdmin={isAdmin}
        />
      </main>
    </div>
  );
}
