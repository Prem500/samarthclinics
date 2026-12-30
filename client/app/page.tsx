"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { ClinicShell } from "@/components/layout/clinic-shell";
import {
  ADDRESS,
  EMBED,
  MAIL,
  MAP,
  PHONE,
  REVIEWS,
  SERVICES,
  TEAM,
  TEL,
  WHY,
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

/* ── Live open/closed status, always in clinic time ── */
function useClinicStatus() {
  const [status, setStatus] = useState<{ open: boolean; text: string }>();
  useEffect(() => {
    const tick = () => {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        hour: "numeric",
        hourCycle: "h23",
      }).formatToParts();
      const { weekday, hour } = Object.fromEntries(
        parts.map((p) => [p.type, p.value])
      );
      const h = Number(hour),
        workday = weekday !== "Sun",
        open = workday && h >= 10 && h < 20;
      const next =
        workday && h < 10
          ? "today"
          : ["Sat", "Sun"].includes(weekday)
            ? "Monday"
            : "tomorrow";
      setStatus({
        open,
        text: open ? "Open now until 8 PM" : `Closed, opens ${next} at 10 AM`,
      });
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return status;
}

function Hero({ onBook }: { onBook: () => void }) {
  const status = useClinicStatus();
  return (
    <section
      className={`${wrap} grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[1.1fr_1fr]`}
    >
      <div>
        <p className={kicker}>Dehri&apos;s Most Trusted Clinic</p>
        <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl md:text-7xl">
          Best Physiotherapy Clinic in Dehri
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-[#4D6166]">
          Expert Physiotherapy, Ortho and Neuro rehabilitation in Dehri on Sone,
          Rohtas, Bihar. Serving our patients with complete dedication.
        </p>
        <p className="mt-3 max-w-md text-sm text-[#4D6166]">
          Joint Pain · Spinal Problems · Stroke Rehab · Sports Injury · Home
          Physiotherapy · Speech Therapy · Occupational Therapy · Neurological
          Rehabilitation
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={wa("Hello, I would like to connect with Samarth Clinic.")}
            {...ext}
            className={solid}
          >
            Chat on WhatsApp
          </a>
          <a
            href={wa("I wanted to know more about home physiotherapy")}
            {...ext}
            className={ghost}
          >
            I Want Home Physiotherapy
          </a>
          <a href={TEL} className={ghost}>
            Call Now
          </a>
          <button type="button" onClick={onBook} className={ghost}>
            Book Appointment
          </button>
        </div>
        <p
          className="mt-6 flex min-h-5 items-center gap-2 text-sm text-[#4D6166]"
          role="status"
        >
          {status && (
            <>
              <span
                className={`h-2 w-2 rounded-full ${
                  status.open ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              {status.text}
            </>
          )}
        </p>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#E6EEEB] lg:aspect-[4/5] lg:rounded-b-none lg:rounded-t-full">
        <Image
          src="/images/hero_bg_1.jpg"
          alt="Physiotherapy at Samarth Clinic"
          fill
          priority
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}

/* ── Treatment explorer: click or use arrow keys ── */
function ServicesSection({ onBook }: { onBook: () => void }) {
  const [i, setI] = useState(0);
  const { title, desc, img } = SERVICES[i];
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[
      e.key
    ];
    if (!step) return;
    e.preventDefault();
    const n = (i + step + SERVICES.length) % SERVICES.length;
    setI(n);
    (e.currentTarget.children[n] as HTMLElement).focus();
  };

  return (
    <section id="services" className="bg-[#EEF3F1] py-16 md:py-28">
      <div className={wrap}>
        <p className={kicker}>Treatments &amp; Services</p>
        <h2 className={h2}>Specialized Care in Dehri &amp; Rohtas</h2>
        <p className={lead}>
          Comprehensive physiotherapy services — from knee &amp; back pain to
          stroke rehab, speech therapy &amp; home visits across Dehri on Sone,
          Bihar.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-9">
          <div
            role="tablist"
            aria-label="Treatments"
            aria-orientation="vertical"
            onKeyDown={onKey}
            className="flex flex-wrap content-start gap-2 lg:block"
          >
            {SERVICES.map((s, n) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                id={`tab-${n}`}
                aria-selected={n === i}
                aria-controls="treatment"
                tabIndex={n === i ? 0 : -1}
                onClick={() => setI(n)}
                className={`rounded-md border px-3 py-2 text-left text-sm transition-colors lg:block lg:w-full lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-4 lg:text-lg ${
                  n === i
                    ? "border-[#17594A] font-semibold text-[#17594A]"
                    : "border-[#CFDAD6] text-[#4D6166] hover:text-[#14262B]"
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
          <div
            id="treatment"
            role="tabpanel"
            aria-labelledby={`tab-${i}`}
            className="self-start lg:sticky lg:top-24"
          >
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-[#DCE4E1]">
              <Image
                key={img}
                src={img}
                alt={`${title} - Samarth Clinic Dehri`}
                fill
                sizes="(min-width:1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <h3 className="mt-6 text-2xl font-semibold">{title}</h3>
            <p className="mt-3 max-w-lg leading-relaxed text-[#4D6166]">
              {desc}
            </p>
            <a
              href={wa(
                `Hello, I would like to know about ${title.toLowerCase()}.`
              )}
              {...ext}
              className="mt-4 inline-block text-sm font-semibold text-[#17594A] underline underline-offset-4"
            >
              Ask about this on WhatsApp
            </a>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-[#CFDAD6] pt-10 md:flex-row md:items-center">
          <div>
            <p className={kicker}>Dehri&apos;s Premier Rehabilitation Center</p>
            <h3 className="text-2xl font-semibold">
              Start Your Recovery Today
            </h3>
            <p className="mt-2 text-[#4D6166]">
              Trusted by patients across Dehri, Sasaram, Aurangabad &amp; Rohtas
              district.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={onBook} className={solid}>
              Book Appointment
            </button>
            <Link href="/services" className={ghost}>
              All Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const TeamSection = () => (
  <section id="about" className={`${wrap} py-16 md:py-28`}>
    <div className="mx-auto max-w-2xl text-center">
      <p className={kicker}>Expert Medical Team</p>
      <h2 className={h2}>Experts Team Only</h2>
      <p className={`${lead} mx-auto`}>
        Qualified, compassionate professionals dedicated to your complete recovery
        at our physiotherapy center in Dehri.
      </p>
    </div>
    <div className="mx-auto mt-10 grid max-w-3xl gap-10 sm:grid-cols-2 sm:gap-8">
      {TEAM.map(({ name, role, qual, bio, img }) => (
        <article key={name} className="text-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#EEF3F1]">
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
          <p className="mt-3 text-sm leading-relaxed text-[#4D6166]">{bio}</p>
        </article>
      ))}
    </div>
    <div className="mt-10 text-center">
      <Link href="/about" className={ghost}>
        Meet the full team &amp; story
      </Link>
    </div>
  </section>
);

const HomeVisit = () => (
  <section className="bg-[#17594A] py-16 text-white">
    <div
      className={`${wrap} flex flex-col items-start justify-between gap-6 md:flex-row md:items-center`}
    >
      <div>
        <h2 className={h2}>Can&apos;t travel? We come to you.</h2>
        <p className="mt-3 max-w-xl text-white/80">
          Home physiotherapy across Dehri, Sasaram and Rohtas district.
        </p>
      </div>
      <a
        href={wa("Hello, I would like to request home physiotherapy.")}
        {...ext}
        className={`${btn} bg-white text-[#17594A] hover:bg-[#E6EEEB]`}
      >
        Request a home visit
      </a>
    </div>
  </section>
);

const WhyUs = () => (
  <section className={`${wrap} py-16 md:py-28`}>
    <p className={kicker}>Why People Trust Us?</p>
    <h2 className={h2}>
      Advanced Physiotherapy Care Trusted Across Dehri on Sone
    </h2>
    <p className={lead}>
      Whether it&apos;s chronic pain, slip disc, knee pain, paralysis, stroke
      recovery, or sports injuries — our focus is not only pain relief but
      restoring mobility, confidence, and quality of life through modern
      rehabilitation techniques.
    </p>
    <p className="mt-3 text-sm font-semibold">
      Expert Care • Personalized Treatment • Faster Recovery
    </p>
    <dl className="mt-10 grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
      {WHY.map(([title, desc]) => (
        <div key={title} className="border-t border-[#DCE4E1] py-6">
          <dt className="font-semibold">{title}</dt>
          <dd className="mt-2 text-sm leading-relaxed text-[#4D6166]">
            {desc}
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

const Reviews = () => (
  <section className="bg-[#EEF3F1] py-16 md:py-28">
    <div className={wrap}>
      <p className={kicker}>Patient Reviews</p>
      <h2 className={h2}>What Our Patients Say</h2>
      <div className="mt-10 gap-10 md:columns-2 lg:columns-3">
        {REVIEWS.map(([name, role, text]) => (
          <figure
            key={name}
            className="mb-8 break-inside-avoid border-t border-[#CFDAD6] pt-5"
          >
            <blockquote className="leading-relaxed">“{text}”</blockquote>
            <figcaption className="mt-3 text-sm text-[#4D6166]">
              <b className="text-[#14262B]">{name}</b>, {role}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

const ContactSection = () => (
  <section
    id="contact"
    className={`${wrap} grid grid-cols-1 gap-10 py-16 md:py-28 lg:grid-cols-2`}
  >
    <div>
      <p className={kicker}>Visit Us</p>
      <h2 className={h2}>Find Samarth Clinic in Dehri</h2>
      <dl className="mt-8 divide-y divide-[#DCE4E1] border-y border-[#DCE4E1]">
        {[
          ["Address", ADDRESS, MAP],
          ["Phone", PHONE, TEL],
          ["Email", MAIL, `mailto:${MAIL}`],
          ["Hours", "Monday to Saturday, 10 AM to 8 PM. Sunday closed."],
        ].map(([label, value, href]) => (
          <div
            key={label}
            className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 py-4"
          >
            <dt className="text-sm text-[#4D6166]">{label}</dt>
            <dd className="[overflow-wrap:anywhere]">
              {href ? (
                <a
                  href={href}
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
      <div className="mt-6 rounded-2xl bg-[#14262B] p-6 text-white">
        <h3 className="font-semibold">Emergency Contact</h3>
        <p className="mt-1 text-sm text-white/80">
          Available for urgent physiotherapy cases across Dehri &amp; Rohtas.
        </p>
        <div className="mt-4 flex gap-3">
          <a href={TEL} className={`${btn} bg-white text-[#14262B]`}>
            Call
          </a>
          <a href={wa()} {...ext} className={`${btn} border border-white/30`}>
            WhatsApp
          </a>
        </div>
      </div>
    </div>
    <iframe
      src={EMBED}
      title="Map to Samarth Clinic, Dehri on Sone"
      loading="lazy"
      className="h-96 w-full rounded-2xl border-0 bg-[#EEF3F1] lg:h-full"
    />
  </section>
);

export default function HomePage() {
  return (
    <ClinicShell>
      {({ openBooking }) => (
        <>
          <Hero onBook={openBooking} />
          <ServicesSection onBook={openBooking} />
          <TeamSection />
          <WhyUs />
          <Reviews />
          <HomeVisit />
          <ContactSection />
        </>
      )}
    </ClinicShell>
  );
}
