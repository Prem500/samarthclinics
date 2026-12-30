"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Schibsted_Grotesk } from "next/font/google";
import { Eye, EyeOff, LogIn, ArrowLeft } from "lucide-react";

const font = Schibsted_Grotesk({ subsets: ["latin"] });

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Invalid email or password.");
        setLoading(false);
        return;
      }

      window.location.assign("/dashboard");
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div
      className={`${font.className} flex min-h-screen flex-col bg-[#EEF3F1] text-[#14262B]`}
    >
      <header className="border-b border-[#DCE4E1] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="leading-tight">
            <span className="block text-lg font-bold tracking-tight">
              Samarth Clinic
            </span>
            <span className="block text-[11px] text-[#17594A]">
              Physiotherapy &amp; Rehabilitation · Dehri
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#4D6166] transition-colors hover:text-[#17594A]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-md rounded-2xl border border-[#DCE4E1] bg-white p-8">
          <p className="text-sm font-semibold text-[#17594A]">Clinic Portal</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Sign in
          </h1>
          <p className="mt-1.5 text-sm text-[#4D6166]">
            Admin and staff login for Samarth Clinic.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-[#14262B]"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@samarthclinic.life"
                className="w-full rounded-md border border-[#CFDAD6] bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#17594A] focus:ring-2 focus:ring-[#17594A]/15"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-[#14262B]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-md border border-[#CFDAD6] bg-white px-3.5 py-2.5 pr-11 text-sm outline-none transition-colors focus:border-[#17594A] focus:ring-2 focus:ring-[#17594A]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4D6166] hover:text-[#14262B]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#17594A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#10443A] disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" />
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
