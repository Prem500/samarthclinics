"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Schibsted_Grotesk } from "next/font/google";
import { Menu, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import AppointmentForm from "@/components/booking/appointment-form";
import {
  ADDRESS,
  KEYWORDS,
  MAIL,
  MAP,
  NAV,
  PHONE,
  SERVICES,
  SOCIAL,
  TEL,
  ext,
  ghost,
  solid,
  wa,
  wrap,
} from "@/lib/clinic-data";

export const clinicFont = Schibsted_Grotesk({ subsets: ["latin"] });

export function ClinicHeader({ onBook }: { onBook: () => void }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = NAV.map(([name, href]) => {
    const active = href === "/" ? pathname === "/" : pathname?.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        onClick={() => setOpen(false)}
        className={`py-2 text-sm transition-colors hover:text-[#17594A] ${
          active ? "font-semibold text-[#17594A]" : "text-[#14262B]"
        }`}
      >
        {name}
      </Link>
    );
  });

  return (
    <>
      <div className="bg-[#14262B] text-xs text-white/80">
        <div
          className={`${wrap} flex flex-wrap justify-between gap-x-6 gap-y-1 py-2`}
        >
          <a href={TEL} className="hover:text-white">
            {PHONE}
          </a>
          <span className="hidden sm:inline">
            Canal Rd, Rajputana Mohalla, Dehri, Bihar
          </span>
          <span>Mon–Sat · 10 AM–8 PM</span>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-[#DCE4E1] bg-white/95 backdrop-blur">
        <div className={`${wrap} flex h-16 items-center justify-between`}>
          <Link href="/" className="leading-tight">
            <span className="block text-lg font-bold tracking-tight text-[#14262B]">
              Samarth Clinic
            </span>
            <span className="block text-[11px] text-[#17594A]">
              Physiotherapy &amp; Rehabilitation · Dehri
            </span>
          </Link>
          <nav className="hidden items-center gap-7 md:flex">
            {links}
            <Link href="/login" className={`${ghost} !px-4 !py-2`}>
              Login
            </Link>
            <button type="button" onClick={onBook} className={`${solid} !py-2`}>
              Book a visit
            </button>
          </nav>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Menu"
            className="p-2 md:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className={`${wrap} flex flex-col pb-4 md:hidden`}>
            {links}
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className={`${ghost} mt-2`}
            >
              Login
            </Link>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onBook();
              }}
              className={`${solid} mt-2`}
            >
              Book a visit
            </button>
          </nav>
        )}
      </header>
    </>
  );
}

export function ClinicFooter() {
  return (
    <footer className="border-t border-[#DCE4E1] bg-white pb-24 pt-14 text-sm text-[#4D6166]">
      <div className={wrap}>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-bold text-[#14262B]">Samarth Clinic</p>
            <p className="text-[#17594A]">
              Physiotherapy &amp; Rehabilitation · Dehri
            </p>
            <p className="mt-3 leading-relaxed">
              Expert physiotherapy, neuro rehabilitation &amp; home visit
              services in Dehri on Sone, Rohtas, Bihar.
            </p>
            <div className="mt-4 flex gap-4">
              {SOCIAL.map(([name, href]) => (
                <a
                  key={name}
                  href={href}
                  {...ext}
                  className="underline underline-offset-4 hover:text-[#17594A]"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 font-semibold text-[#14262B]">Quick Links</p>
            {NAV.map(([name, href]) => (
              <Link
                key={href}
                href={href}
                className="mb-2 block hover:text-[#17594A]"
              >
                {name}
              </Link>
            ))}
            <Link href="/login" className="mb-2 block hover:text-[#17594A]">
              Login
            </Link>
          </div>
          <div>
            <p className="mb-3 font-semibold text-[#14262B]">Treatments</p>
            {SERVICES.filter((s) => s.title !== "Orthopedic consultation").map(
              (s) => (
                <Link
                  key={s.title}
                  href="/services"
                  className="mb-2 block hover:text-[#17594A]"
                >
                  {s.title}
                </Link>
              )
            )}
          </div>
          <div className="space-y-3 break-words">
            <p className="font-semibold text-[#14262B]">Contact</p>
            <p>
              <a
                href={MAP}
                {...ext}
                className="hover:text-[#17594A] hover:underline"
              >
                {ADDRESS}
              </a>
            </p>
            <a href={TEL} className="block hover:text-[#17594A]">
              {PHONE}
            </a>
            <a href={`mailto:${MAIL}`} className="block hover:text-[#17594A]">
              {MAIL}
            </a>
          </div>
        </div>
        <p className="mt-10 border-t border-[#DCE4E1] pt-6 text-xs leading-relaxed">
          {KEYWORDS}
        </p>
        <p className="mt-4 text-xs">
          © {new Date().getFullYear()} Samarth Clinic, Dehri. Best Physiotherapy
          Clinic in Dehri on Sone, Rohtas, Bihar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export function BookingDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto border-[#DCE4E1] bg-white">
        <DialogHeader>
          <DialogTitle className="text-[#14262B]">
            Book Your Consultation
          </DialogTitle>
        </DialogHeader>
        <p className="text-sm text-[#4D6166]">
          With Dr. Prem Prakash — Samarth Clinic, Dehri
        </p>
        <AppointmentForm />
        <div className="space-y-1 border-t border-[#DCE4E1] pt-4 text-sm text-[#4D6166]">
          <p className="font-semibold text-[#14262B]">
            Dr. Prem Prakash, Senior Physiotherapist · BPT · 5+ yrs
          </p>
          <p>
            <a href={MAP} {...ext} className="underline">
              {ADDRESS}
            </a>
          </p>
          <p>Mon–Sat: 10 AM – 8 PM · Sunday Closed</p>
          <p>
            <a href={TEL} className="underline">
              {PHONE}
            </a>{" "}
            · Emergency &amp; Appointments
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ClinicShell({
  children,
}: {
  children: (ctx: { openBooking: () => void }) => ReactNode;
}) {
  const [booking, setBooking] = useState(false);
  const openBooking = () => setBooking(true);

  return (
    <div className={`${clinicFont.className} min-h-screen bg-white text-[#14262B]`}>
      <ClinicHeader onBook={openBooking} />
      <main>{children({ openBooking })}</main>
      <ClinicFooter />
      <a
        href={wa()}
        {...ext}
        className={`${solid} fixed bottom-5 right-5 z-30 !rounded-full shadow-lg`}
      >
        WhatsApp
      </a>
      <BookingDialog open={booking} onOpenChange={setBooking} />
    </div>
  );
}
