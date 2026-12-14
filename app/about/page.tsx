"use client";

import { useState } from "react";

export default function AboutPage() {
  const [bio, setBio] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  async function handleGenerateBio() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/about", {
        method: "POST",
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "مشکلی پیش آمد.");
      } else {
        setBio(data.text);
      }
    } catch {
      setError("خطا در برقراری ارتباط با صفحه یا سرور.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6"
      dir="rtl"
    >
      <div className="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-lg">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">درباره من</h1>
          <p className="text-slate-300 text-sm leading-7">
            من در حال یادگیری عمیق React، Next.js، مدیریت وضعیت (State Management) و مفاهیم شبکه هستم و این صفحه با اتصال به OpenRouter ساخته شده است.
          </p>
        </div>

        <button
          onClick={handleGenerateBio}
          disabled={loading}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm font-medium transition cursor-pointer"
        >
          {loading ? "در حال تولید متن با OpenRouter..." : "تولید معرفی با OpenRouter"}
        </button>

        {error && (
          <div className="p-3 rounded-xl bg-red-950/60 border border-red-800 text-red-200 text-sm">
            {error}
          </div>
        )}

        {bio && (
          <div className="p-4 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-100 text-sm leading-8 whitespace-pre-line">
            {bio}
          </div>
        )}
      </div>
    </main>
  );
}