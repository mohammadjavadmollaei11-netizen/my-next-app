"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const COUNTER_STORAGE_KEY = "mj_persistent_counter_value";

export default function Home() {
  // نگهداری عدد شمارنده در state برای آپدیت لحظه‌ای ظاهر صفحه
  const [count, setCount] = useState<number>(0);

  // مشخص می‌کند آیا خواندن مقدار اولیه از localStorage انجام شده یا خیر
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  // هنگام لود شدن صفحه در مرورگر، مقدار قبلی شمارنده را از localStorage می‌خوانیم
  useEffect(() => {
    try {
      const savedValue = window.localStorage.getItem(COUNTER_STORAGE_KEY);
      if (savedValue !== null) {
        const parsedNumber = Number(savedValue);
        if (!Number.isNaN(parsedNumber)) {
          setCount(parsedNumber);
        }
      }
    } catch (error) {
      console.error("Failed to read counter from localStorage:", error);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // تابع کمکی برای تغییر عدد و ذخیره هم‌زمان آن در localStorage
  const updateCount = (newValue: number) => {
    setCount(newValue);
    try {
      window.localStorage.setItem(COUNTER_STORAGE_KEY, String(newValue));
    } catch (error) {
      console.error("Failed to save counter to localStorage:", error);
    }
  };

  const handleIncrease = () => {
    updateCount(count + 1);
  };

  const handleDecrease = () => {
    updateCount(count - 1);
  };

  const handleReset = () => {
    updateCount(0);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col items-center justify-between gap-12 py-20 px-8 sm:px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert h-5 w-[100px]"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        <div className="flex flex-col items-center gap-4 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xl text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Hello Mohammad Javad! My first Next.js page.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            شمارنده ماندگار روی برنچ{" "}
            <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-200">
              develop
            </span>
          </p>
        </div>

        {/* بخش شمارنده ماندگار */}
        <section className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-6 sm:p-8 flex flex-col items-center gap-6">
          <div className="text-center space-y-1">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              مقدار فعلی شمارنده (ذخیره‌شده در localStorage)
            </p>
            <div className="text-5xl font-bold tabular-nums text-zinc-900 dark:text-zinc-50 py-2">
              {isInitialized ? count : "..."}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleDecrease}
              className="rounded-full border border-zinc-300 dark:border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition cursor-pointer"
            >
              کاهش (-1)
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="rounded-full border border-zinc-300 dark:border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition cursor-pointer"
            >
              ریست (0)
            </button>

            <button
              type="button"
              onClick={handleIncrease}
              className="rounded-full bg-zinc-900 dark:bg-zinc-100 px-5 py-2.5 text-sm font-medium text-white dark:text-zinc-900 hover:opacity-90 transition cursor-pointer"
            >
              افزایش (+1)
            </button>
          </div>
        </section>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert h-[14px] w-4"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={14}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}