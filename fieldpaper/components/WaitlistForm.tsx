"use client";

import { useState } from "react";

interface WaitlistFormProps {
  size?: "lg" | "md";
}

export default function WaitlistForm({ size = "lg" }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong");
      }

      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Try again.");
    }
  };

  if (status === "success") {
    return (
      <div
        className={`flex items-center gap-3 ${size === "lg" ? "py-4" : "py-3"} px-5 bg-green-50 border border-green-200 rounded-xl`}
      >
        <svg
          className="w-5 h-5 text-green-500 flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p className="text-green-700 font-medium text-sm">
          You&apos;re on the list! We&apos;ll be in touch when early access opens.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        required
        disabled={status === "loading"}
        className={`flex-1 ${
          size === "lg" ? "px-4 py-3 text-base" : "px-4 py-2.5 text-sm"
        } border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent placeholder-slate-400 disabled:opacity-60`}
      />
      <button
        type="submit"
        disabled={status === "loading" || !email}
        className={`${
          size === "lg" ? "px-6 py-3 text-base" : "px-5 py-2.5 text-sm"
        } bg-orange-500 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors whitespace-nowrap`}
      >
        {status === "loading" ? "Joining..." : "Get Early Access"}
      </button>
      {status === "error" && (
        <p className="sm:col-span-2 text-sm text-red-500 mt-1">{errorMessage}</p>
      )}
    </form>
  );
}
