"use client";

import Image from "next/image";
import Link from "next/link";
import { ClinicShell } from "@/components/layout/clinic-shell";
import {
  SERVICES,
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

const SPECIALIZED_PROGRAMS = [
  {
    category: "Orthopedic Physiotherapy",
    description:
      "Specialized treatment for musculoskeletal conditions and injuries.",
    items: [
      [
        "Joint Rehabilitation",
        "Comprehensive treatment for knees, hips, shoulders, and other joints.",
      ],
      [
        "Post-Surgical Rehabilitation",
        "Structured recovery programs following orthopedic surgeries to restore mobility.",
      ],
      [
        "Shoulder Rehabilitation",
        "Targeted care for rotator cuff injuries, impingement, and frozen shoulder.",
      ],
      [
        "Spinal Care",
        "Treatment for back pain, slip disc, sciatica, and spinal alignment issues.",
      ],
    ],
  },
  {
    category: "Neurological Physiotherapy",
    description:
      "Specialized care for neurological conditions and long-term recovery.",
    items: [
      [
        "Stroke Rehabilitation",
        "Comprehensive programs to restore movement and independence after stroke.",
      ],
      [
        "Neuro Rehabilitation",
        "Structured rehab for brain and spinal cord injuries focusing on function.",
      ],
      [
        "Condition Management",
        "Support for Parkinson's, paralysis, and other neurological conditions.",
      ],
      [
        "Balance & Coordination",
        "Training to improve stability, gait, and fall prevention.",
      ],
    ],
  },
  {
    category: "Sports & Pediatric Care",
    description:
      "Tailored rehabilitation for athletes and growing children.",
    items: [
      [
        "Sports Injury Rehabilitation",
        "Return-to-play recovery with strength and movement training.",
      ],
      [
        "Developmental Therapy",
        "Support for children with developmental delays and motor skill challenges.",
      ],
      [
        "Postural Correction",
        "Programs addressing posture and promoting healthy musculoskeletal growth.",
      ],
    ],
  },
  {
    category: "Communication & Daily Living",
    description:
      "Therapy services for speech clarity, language, and daily independence.",
    items: [
      [
        "Speech Therapy",
        "Professional therapy for communication skills, clarity, and language development.",
      ],
      [
        "Occupational Therapy",
        "Practical training to regain independence in daily living activities.",
      ],
    ],
  },
];

const APPROACH = [
  ["01", "Comprehensive assessment", "Thorough diagnosis to identify the root cause of pain or limitation."],
  ["02", "Personalized plan", "Custom treatment protocol built around your condition and recovery goals."],
  ["03", "Evidence-based therapy", "Modern manual therapy, electrotherapy, and neuro rehabilitation techniques."],
  ["04", "Progress tracking", "Regular follow-ups, home exercise guidance, and measurable milestones."],
];

export default function ServicesPage() {
  return (
    <ClinicShell>
      {({ openBooking }) => (
        <>
          {/* Page Header */}
          <section className="border-b border-[#DCE4E1] bg-white py-14 md:py-20">
            <div className={wrap}>
              <p className={kicker}>Treatments &amp; Services</p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl md:text-6xl">
                Specialized physiotherapy &amp; rehabilitation.
              </h1>
              <p className={lead}>
                From knee &amp; back pain to stroke recovery, speech therapy,
                occupational therapy, and doorstep home physiotherapy across
                Dehri on Sone &amp; Rohtas.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={openBooking} className={solid}>
                  Book Consultation
                </button>
                <a
                  href={wa(
                    "Hello, I would like to know more about your physiotherapy services."
                  )}
                  {...ext}
                  className={ghost}
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </section>

          {/* All 10 Core Services Grid */}
          <section className="bg-[#EEF3F1] py-16 md:py-24">
            <div className={wrap}>
              <p className={kicker}>Core Services</p>
              <h2 className={h2}>All treatments we offer</h2>
              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICES.map(({ title, desc, img }) => (
                  <article
                    key={title}
                    className="flex flex-col border-t border-[#CFDAD6] pt-5"
                  >
                    <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-[#DCE4E1]">
                      <Image
                        src={img}
                        alt={`${title} - Samarth Clinic Dehri`}
                        fill
                        sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4D6166]">
                      {desc}
                    </p>
                    <div className="mt-4 flex items-center gap-5 text-sm font-semibold">
                      <button
                        type="button"
                        onClick={openBooking}
                        className="text-[#17594A] underline underline-offset-4"
                      >
                        Book
                      </button>
                      <a
                        href={wa(
                          `Hello, I would like to know about ${title.toLowerCase()}.`
                        )}
                        {...ext}
                        className="text-[#4D6166] hover:text-[#17594A]"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Specialized Programs */}
          <section className={`${wrap} py-16 md:py-24`}>
            <p className={kicker}>Specialized Programs</p>
            <h2 className={h2}>Focused care by condition</h2>
            <div className="mt-10 space-y-14">
              {SPECIALIZED_PROGRAMS.map(({ category, description, items }) => (
                <div
                  key={category}
                  className="grid gap-6 border-t border-[#DCE4E1] pt-8 lg:grid-cols-[0.8fr_1.2fr]"
                >
                  <div>
                    <h3 className="text-2xl font-semibold">{category}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4D6166]">
                      {description}
                    </p>
                  </div>
                  <dl className="grid gap-6 sm:grid-cols-2">
                    {items.map(([name, detail]) => (
                      <div key={name}>
                        <dt className="font-semibold text-[#14262B]">{name}</dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[#4D6166]">
                          {detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </section>

          {/* Treatment Approach */}
          <section className="bg-[#EEF3F1] py-16 md:py-24">
            <div className={wrap}>
              <p className={kicker}>How We Treat</p>
              <h2 className={h2}>Our 4-step recovery approach</h2>
              <dl className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
                {APPROACH.map(([num, title, desc]) => (
                  <div key={num} className="border-t border-[#CFDAD6] pt-5">
                    <p className="text-xs font-semibold text-[#17594A]">{num}</p>
                    <dt className="mt-2 font-semibold">{title}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-[#4D6166]">
                      {desc}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-[#17594A] py-16 text-white">
            <div
              className={`${wrap} flex flex-col items-start justify-between gap-6 md:flex-row md:items-center`}
            >
              <div>
                <h2 className={h2}>Ready to begin your treatment?</h2>
                <p className="mt-3 max-w-xl text-white/80">
                  Schedule a 1-on-1 consultation at our clinic or request home
                  physiotherapy.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={openBooking}
                  className={`${btn} bg-white text-[#17594A] hover:bg-[#E6EEEB]`}
                >
                  Book Consultation
                </button>
                <Link
                  href="/contact"
                  className={`${btn} border border-white/35 text-white hover:bg-white/10`}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </section>
        </>
      )}
    </ClinicShell>
  );
}
