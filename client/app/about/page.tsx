"use client";

import Image from "next/image";
import Link from "next/link";
import { ClinicShell } from "@/components/layout/clinic-shell";
import {
  FULL_TEAM,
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

const STATS = [
  ["4500+", "Recovery journeys supported"],
  ["4+ yrs", "Dedicated clinical experience"],
  ["4.9 ★", "Google patient rating"],
  ["Mon–Sat", "10 AM to 8 PM clinic hours"],
];

const EXPERTISE = [
  "Advanced Physiotherapy & Rehabilitation",
  "Neuro Rehabilitation (Stroke, Paralysis & Neurological Conditions)",
  "Orthopedic & Sports Injury Rehabilitation",
  "Pain Management & Advanced Recovery Solutions",
  "Speech & Language Therapy",
  "Occupational Therapy for Functional Independence",
  "Pediatric & Child Rehabilitation",
  "Home Physiotherapy & Personalized Care",
];

const COMMITMENT = [
  "4500+ Recovery Journeys Supported",
  "3+ Years of Dedicated Clinical Experience",
  "Advanced Technology for Faster Recovery & Pain Relief",
  "Multidisciplinary Rehabilitation Approach",
  "Personalized Treatment Plans for Every Individual",
  "Trusted by Families Across Dehri on Sone & Nearby Areas",
];

export default function AboutPage() {
  return (
    <ClinicShell>
      {({ openBooking }) => (
        <>
          {/* Page Header */}
          <section className="border-b border-[#DCE4E1] bg-white py-14 md:py-20">
            <div className={wrap}>
              <p className={kicker}>About Samarth Clinic</p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl md:text-6xl">
                Helping Dehri move better since 2022.
              </h1>
              <p className={lead}>
                Physiotherapy · Neuro Rehab · Pain Management · Speech Therapy ·
                Occupational Therapy · Advanced Rehabilitation in Dehri on Sone,
                Rohtas, Bihar.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={openBooking} className={solid}>
                  Book Appointment
                </button>
                <a
                  href={wa(
                    "Hello, I would like to connect with Samarth Clinic."
                  )}
                  {...ext}
                  className={ghost}
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </section>

          {/* Metrics Strip */}
          <section className="bg-[#EEF3F1] py-10">
            <dl
              className={`${wrap} grid grid-cols-2 gap-8 md:grid-cols-4`}
            >
              {STATS.map(([value, label]) => (
                <div key={label} className="border-t border-[#CFDAD6] pt-4">
                  <dt className="text-3xl font-semibold tracking-tight text-[#14262B]">
                    {value}
                  </dt>
                  <dd className="mt-1 text-sm text-[#4D6166]">{label}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Story */}
          <section className={`${wrap} py-16 md:py-24`}>
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className={kicker}>Our Story</p>
                <h2 className={h2}>Evidence-based care, close to home.</h2>
              </div>
              <div className="space-y-5 leading-relaxed text-[#4D6166]">
                <p>
                  For over 4+ years, Samarth Clinic has been dedicated to
                  improving lives through advanced physiotherapy,
                  rehabilitation, and patient-centered care. Our mission is to
                  help individuals overcome pain, restore mobility, and regain
                  independence through evidence-based treatments and
                  compassionate support.
                </p>
                <p>
                  Founded in 2022 by Dr. Prem Prakash, Samarth Clinic was
                  established with a vision to provide high-quality
                  physiotherapy, rehabilitation, and multidisciplinary therapy
                  services in a welcoming and supportive environment. Since
                  then, we have continuously integrated modern rehabilitation
                  technologies and personalized treatment protocols.
                </p>
                <p>
                  Our approach goes beyond symptom relief — we focus on
                  identifying and treating the root cause of pain, movement
                  limitations, and functional challenges, designing every plan
                  around each patient&apos;s recovery goals.
                </p>
              </div>
            </div>
          </section>

          {/* Vision & Mission */}
          <section className="bg-[#EEF3F1] py-16 md:py-24">
            <div className={`${wrap} grid gap-10 md:grid-cols-2`}>
              <div className="border-t border-[#17594A] pt-6">
                <p className={kicker}>Our Vision</p>
                <h2 className="text-2xl font-semibold">
                  Trusted multidisciplinary rehabilitation in Rohtas.
                </h2>
                <p className="mt-3 leading-relaxed text-[#4D6166]">
                  To become a trusted center for advanced physiotherapy,
                  rehabilitation, speech therapy, and occupational therapy,
                  delivering compassionate care, innovative treatments, and
                  meaningful recovery outcomes.
                </p>
              </div>
              <div className="border-t border-[#17594A] pt-6">
                <p className={kicker}>Our Mission</p>
                <h2 className="text-2xl font-semibold">
                  Faster recovery and lasting independence.
                </h2>
                <p className="mt-3 leading-relaxed text-[#4D6166]">
                  To help individuals overcome pain, improve mobility, enhance
                  communication skills, regain functional independence, and
                  achieve a healthier life through evidence-based physiotherapy
                  and multidisciplinary rehabilitation services.
                </p>
              </div>
            </div>
          </section>

          {/* Expertise & Commitment */}
          <section className={`${wrap} py-16 md:py-24`}>
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <p className={kicker}>Areas of Expertise</p>
                <h2 className={h2}>What we specialize in</h2>
                <ul className="mt-8 divide-y divide-[#DCE4E1] border-y border-[#DCE4E1]">
                  {EXPERTISE.map((item) => (
                    <li key={item} className="py-3.5 text-sm text-[#14262B]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className={kicker}>Commitment to Excellence</p>
                <h2 className={h2}>Why families choose us</h2>
                <ul className="mt-8 divide-y divide-[#DCE4E1] border-y border-[#DCE4E1]">
                  {COMMITMENT.map((item) => (
                    <li key={item} className="py-3.5 text-sm text-[#14262B]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Full Team */}
          <section className="bg-[#EEF3F1] py-16 md:py-24">
            <div className={wrap}>
              <div className="mx-auto max-w-2xl text-center">
                <p className={kicker}>Expert Medical Team</p>
                <h2 className={h2}>Who will treat you</h2>
                <p className={`${lead} mx-auto`}>
                  Qualified, compassionate professionals dedicated to your
                  complete recovery at our physiotherapy center in Dehri.
                </p>
              </div>
              <div className="mx-auto mt-10 grid max-w-3xl gap-10 sm:grid-cols-2 sm:gap-8">
                {FULL_TEAM.map(({ name, role, qual, bio, img }) => (
                  <article key={name} className="text-center">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#DCE4E1]">
                      <Image
                        src={`/servicesimages/${img}`}
                        alt={name}
                        fill
                        sizes="(min-width:640px) 50vw, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold">{name}</h3>
                    <p className="text-sm font-medium text-[#17594A]">{role}</p>
                    <p className="text-sm text-[#4D6166]">{qual}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4D6166]">
                      {bio}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Band */}
          <section className="bg-[#17594A] py-16 text-white">
            <div
              className={`${wrap} flex flex-col items-start justify-between gap-6 md:flex-row md:items-center`}
            >
              <div>
                <h2 className={h2}>Start your recovery with us.</h2>
                <p className="mt-3 max-w-xl text-white/80">
                  Book a consultation at our Dehri clinic or ask about home
                  physiotherapy.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={openBooking}
                  className={`${btn} bg-white text-[#17594A] hover:bg-[#E6EEEB]`}
                >
                  Book a visit
                </button>
                <Link
                  href="/contact"
                  className={`${btn} border border-white/35 text-white hover:bg-white/10`}
                >
                  Contact us
                </Link>
              </div>
            </div>
          </section>
        </>
      )}
    </ClinicShell>
  );
}
