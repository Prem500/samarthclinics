"use client";

import AppointmentForm from "@/components/booking/appointment-form";
import { ClinicShell } from "@/components/layout/clinic-shell";
import {
  ADDRESS,
  EMBED,
  MAIL,
  MAP,
  PHONE,
  TEL,
  btn,
  ext,
  ghost,
  h2,
  kicker,
  lead,
  solid,
  wa,
  wrap,
} from "@/lib/clinic-data";

const FAQS: Array<[string, string]> = [
  [
    "How do I book an appointment?",
    "Use the appointment form on this page, call us at +91 70041 19766, or message us on WhatsApp. Our team will confirm your slot shortly.",
  ],
  [
    "What should I bring to my first visit?",
    "Please bring any relevant medical reports, X-rays, MRI scans, or previous prescriptions, and wear comfortable clothing that allows easy movement.",
  ],
  [
    "How long does a physiotherapy session last?",
    "A typical session lasts 15–40 minutes depending on your condition. Your first consultation may take longer for a complete assessment.",
  ],
  [
    "Do you provide home physiotherapy?",
    "Yes. We offer home visits across Dehri, Sasaram, and nearby areas in Rohtas district for patients who cannot travel to the clinic.",
  ],
];

export default function ContactPage() {
  return (
    <ClinicShell>
      {() => (
        <>
          {/* Page Header */}
          <section className="border-b border-[#DCE4E1] bg-white py-14 md:py-20">
            <div className={wrap}>
              <p className={kicker}>Contact &amp; Appointments</p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl md:text-6xl">
                Visit Samarth Clinic in Dehri.
              </h1>
              <p className={lead}>
                Reach out for appointments, home physiotherapy inquiries, or
                urgent consultations across Dehri on Sone and Rohtas.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={TEL} className={solid}>
                  Call {PHONE}
                </a>
                <a href={wa()} {...ext} className={ghost}>
                  Chat on WhatsApp
                </a>
                <a href={MAP} {...ext} className={ghost}>
                  Get Directions
                </a>
              </div>
            </div>
          </section>

          {/* Details + Booking Form */}
          <section className="bg-[#EEF3F1] py-16 md:py-24">
            <div
              className={`${wrap} grid grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.05fr]`}
            >
              <div>
                <p className={kicker}>Clinic Details</p>
                <h2 className={h2}>Get in touch</h2>
                <dl className="mt-8 divide-y divide-[#CFDAD6] border-y border-[#CFDAD6]">
                  {[
                    ["Address", ADDRESS, MAP],
                    ["Phone", PHONE, TEL],
                    ["Email", MAIL, `mailto:${MAIL}`],
                    [
                      "Hours",
                      "Monday to Saturday, 10 AM to 8 PM. Sunday closed.",
                    ],
                  ].map(([label, value, href]) => (
                    <div
                      key={label}
                      className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 py-4"
                    >
                      <dt className="text-sm text-[#4D6166]">{label}</dt>
                      <dd className="[overflow-wrap:anywhere]">
                        {href ? (
                          <a
                            href={href}
                            {...(href.startsWith("http") ? ext : {})}
                            className="underline decoration-[#CFDAD6] underline-offset-4 hover:decoration-[#17594A]"
                          >
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 rounded-2xl bg-[#14262B] p-6 text-white">
                  <h3 className="font-semibold">Emergency Contact</h3>
                  <p className="mt-1 text-sm text-white/80">
                    Available for urgent physiotherapy consultations across
                    Dehri &amp; Rohtas.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={TEL}
                      className={`${btn} bg-white text-[#14262B] hover:bg-[#E6EEEB]`}
                    >
                      Call Now
                    </a>
                    <a
                      href={wa(
                        "Hello Doctor, I need urgent physiotherapy consultation."
                      )}
                      {...ext}
                      className={`${btn} border border-white/30 text-white hover:bg-white/10`}
                    >
                      WhatsApp Emergency
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#DCE4E1] bg-white p-6 sm:p-8">
                <p className={kicker}>Online Booking</p>
                <h2 className="text-2xl font-semibold tracking-tight">
                  Book an appointment
                </h2>
                <p className="mb-6 mt-1.5 text-sm text-[#4D6166]">
                  Submissions are saved directly to our clinic schedule for
                  quick confirmation.
                </p>
                <AppointmentForm />
              </div>
            </div>
          </section>

          {/* Map */}
          <section className={`${wrap} py-16 md:py-24`}>
            <p className={kicker}>Location</p>
            <h2 className={h2}>Find us on the map</h2>
            <iframe
              src={EMBED}
              title="Map to Samarth Clinic, Dehri on Sone"
              loading="lazy"
              className="mt-8 h-96 w-full rounded-2xl border-0 bg-[#EEF3F1] md:h-[460px]"
            />
          </section>

          {/* FAQs */}
          <section className="bg-[#EEF3F1] py-16 md:py-24">
            <div className={`${wrap} max-w-4xl`}>
              <p className={kicker}>Common Questions</p>
              <h2 className={h2}>Frequently asked questions</h2>
              <dl className="mt-8 divide-y divide-[#CFDAD6] border-y border-[#CFDAD6]">
                {FAQS.map(([q, a]) => (
                  <div key={q} className="py-5">
                    <dt className="text-lg font-semibold text-[#14262B]">
                      {q}
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-[#4D6166]">
                      {a}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </>
      )}
    </ClinicShell>
  );
}
