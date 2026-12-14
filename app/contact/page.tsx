"use client";

import { useState } from "react";

export default function ContactPage() {
  // مدیریت مقدار فیلدهای فرم
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // مدیریت وضعیت نمایش پیام (خطا / موفقیت / بدون پیام)
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // اعتبارسنجی: هر سه فیلد الزامی هستند
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      return;
    }

    // فرم معتبر است → پیام موفقیت و پاک کردن فیلدها
    setStatus("success");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <main dir="rtl" className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <section className="max-w-2xl mx-auto">
        <div className="space-y-2">
          <span className="inline-block text-xs px-3 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30">
            تماس با من
          </span>
          <h1 className="text-3xl font-bold">تماس با ما</h1>
          <p className="text-slate-300 text-sm leading-7">
            لطفاً فرم زیر را تکمیل کنید تا در أقرب زمان ممكن با شما تماس بگیرم.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6"
        >
          {/* پیام خطا */}
          {status === "error" && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              لطفاً تمام فیلدها را پر کنید.
            </div>
          )}

          {/* پیام موفقیت */}
          {status === "success" && (
            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-sm">
              پیام شما با موفقیت ارسال شد. ممنونم!
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-200 mb-1"
              >
                نام و نام خانوادگی *
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="نام و نام خانوادگی را وارد کنید"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-200 mb-1"
              >
                ایمیل *
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="example@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-slate-200 mb-1"
              >
                پیام *
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="پیام خود را اینجا بنویسید..."
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={status === "success"}
            className="w-full px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 text-white font-medium transition-colors"
          >
            {status === "success" ? "ارسال شد ✓" : "ارسال پیام"}
          </button>
        </form>
      </section>
    </main>
  );
}
