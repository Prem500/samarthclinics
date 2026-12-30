"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { CheckCircle, Loader2 } from "lucide-react";
import { format, addDays } from "date-fns";
import { PHONE, TEL } from "@/lib/clinic-data";

const TIME_SLOTS = [
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
];

const inputClass =
  "w-full rounded-md border border-[#CFDAD6] bg-white px-3.5 py-2.5 text-sm text-[#14262B] outline-none transition-colors focus:border-[#17594A] focus:ring-2 focus:ring-[#17594A]/15";

const labelClass = "mb-1.5 block text-sm font-medium text-[#14262B]";

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    age: "",
    address: "",
    date: "",
    time: "10:00",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmedBooking, setConfirmedBooking] = useState<{
    date: string;
    time: string;
    full_name: string;
  } | null>(null);

  useEffect(() => {
    const tomorrow = addDays(new Date(), 1);
    setFormData((prev) => ({
      ...prev,
      date: prev.date || format(tomorrow, "yyyy-MM-dd"),
    }));
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const phone = formData.phone.trim();
    const ageNum = Number(formData.age);

    if (
      !formData.name.trim() ||
      !phone ||
      !formData.age.trim() ||
      !formData.address.trim() ||
      !formData.date
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[0-9]{10,12}$/.test(phone)) {
      setError("Please enter a valid 10–12 digit phone number.");
      return;
    }

    if (!Number.isFinite(ageNum) || ageNum < 1 || ageNum > 120) {
      setError("Please enter a valid age between 1 and 120.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: formData.name.trim(),
          phoneNumber: phone,
          email: formData.email.trim() || undefined,
          age: ageNum,
          address: formData.address.trim(),
          date: formData.date,
          time: formData.time,
          message: formData.message.trim() || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to book appointment. Please try again.");
        return;
      }

      setConfirmedBooking({
        full_name: data.booking.full_name,
        date: data.booking.date,
        time: data.booking.time,
      });

      setFormData({
        name: "",
        phone: "",
        email: "",
        age: "",
        address: "",
        date: format(addDays(new Date(), 1), "yyyy-MM-dd"),
        time: "10:00",
        message: "",
      });
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (confirmedBooking) {
    return (
      <div className="rounded-xl border border-[#DCE4E1] bg-[#EEF3F1] p-6 text-center">
        <CheckCircle className="mx-auto h-10 w-10 text-[#17594A]" />
        <h3 className="mt-3 text-xl font-semibold text-[#14262B]">
          Appointment Request Received
        </h3>
        <p className="mt-2 text-sm text-[#4D6166]">
          Thank you, <b className="text-[#14262B]">{confirmedBooking.full_name}</b>.
          Our team will confirm your slot shortly.
        </p>
        <div className="mt-4 rounded-lg border border-[#CFDAD6] bg-white p-4 text-sm text-[#4D6166]">
          <p>
            <strong className="text-[#14262B]">Date:</strong>{" "}
            {confirmedBooking.date}
          </p>
          <p className="mt-1">
            <strong className="text-[#14262B]">Time:</strong>{" "}
            {confirmedBooking.time}
          </p>
          <p className="mt-1">
            <strong className="text-[#14262B]">Doctor:</strong> Dr. Prem Prakash
          </p>
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setConfirmedBooking(null)}
            className="inline-flex items-center justify-center rounded-md border border-[#CFDAD6] bg-white px-5 py-2.5 text-sm font-semibold text-[#14262B] transition-colors hover:bg-black/5"
          >
            Book Another
          </button>
          <a
            href={TEL}
            className="inline-flex items-center justify-center rounded-md bg-[#17594A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#10443A]"
          >
            Call {PHONE}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="bk-name"
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className={inputClass}
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="bk-phone" className={labelClass}>
            Phone Number *
          </label>
          <input
            id="bk-phone"
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className={inputClass}
            placeholder="10-digit mobile number"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-email" className={labelClass}>
            Email (Optional)
          </label>
          <input
            id="bk-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="bk-age" className={labelClass}>
            Age *
          </label>
          <input
            id="bk-age"
            type="number"
            name="age"
            required
            min={1}
            max={120}
            value={formData.age}
            onChange={handleChange}
            className={inputClass}
            placeholder="Age"
          />
        </div>
      </div>

      <div>
        <label htmlFor="bk-address" className={labelClass}>
          Address *
        </label>
        <input
          id="bk-address"
          type="text"
          name="address"
          required
          value={formData.address}
          onChange={handleChange}
          className={inputClass}
          placeholder="Your locality / address"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-date" className={labelClass}>
            Preferred Date *
          </label>
          <input
            id="bk-date"
            type="date"
            name="date"
            required
            value={formData.date}
            onChange={handleChange}
            min={format(new Date(), "yyyy-MM-dd")}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="bk-time" className={labelClass}>
            Preferred Time *
          </label>
          <select
            id="bk-time"
            name="time"
            required
            value={formData.time}
            onChange={handleChange}
            className={inputClass}
          >
            {TIME_SLOTS.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="bk-message" className={labelClass}>
          Condition / Message (Optional)
        </label>
        <textarea
          id="bk-message"
          name="message"
          rows={3}
          value={formData.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
          placeholder="Briefly describe your pain or therapy need"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#17594A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10443A] disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Booking Appointment...
          </>
        ) : (
          "Confirm Appointment Request"
        )}
      </button>
    </form>
  );
}
