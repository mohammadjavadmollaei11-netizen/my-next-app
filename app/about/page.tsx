import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">درباره من (About Page)</h1>
      <p className="mt-4">این دومین صفحه من در Next.js است!</p>
      
      <Link href="/" className="mt-6 inline-block text-blue-500 underline">
        بازگشت به صفحه اصلی
      </Link>
    </main>
  );
}
