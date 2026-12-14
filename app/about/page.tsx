export default function AboutPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6"
    >
      <section className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6">
        <div className="space-y-2">
          <span className="inline-block text-xs px-3 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30">
            درباره من
          </span>
          <h1 className="text-3xl font-bold">محمدجواد</h1>
          <p className="text-slate-300 text-sm leading-7">
            فارغ‌التحصیل مدیریت بازرگانی با سابقه کار در حوزه‌های اجرایی. در حال یادگیری گام‌به‌گام توسعه وب مدرن با React، Next.js، TypeScript و Tailwind CSS هستم.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/70 space-y-1.5">
            <h2 className="font-semibold text-sm text-slate-100">
              مسیر یادگیری
            </h2>
            <p className="text-slate-300 text-xs leading-6">
              React، Next.js، TypeScript، Tailwind CSS، Git و GitHub، مدیریت وضعیت و مفاهیم پایه شبکه.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/70 space-y-1.5">
            <h2 className="font-semibold text-sm text-slate-100">
              شیوه کار
            </h2>
            <p className="text-slate-300 text-xs leading-6">
              یادگیری عمیق و مرحله‌به‌مرحله، نوشتن کد تمیز و خوانا، و ثبت نکات مهم در دفترچه.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
