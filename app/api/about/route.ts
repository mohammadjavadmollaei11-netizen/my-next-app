import { NextResponse } from "next/server";

export async function POST() {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "کلید OpenRouter در فایل .env.local پیدا نشد." },
        { status: 500 }
      );
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [
          {
            role: "user",
            content:
              "یک متن معرفی کوتاه، صمیمی و حرفه‌ای به زبان فارسی برای صفحه درباره من یک توسعه‌دهنده وب که در حال یادگیری React، Next.js و State Management است بنویس.",
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data?.error?.message || "خطا در دریافت پاسخ از OpenRouter" },
        { status: response.status }
      );
    }

    const text = data.choices?.[0]?.message?.content || "پاسخی دریافت نشد.";
    return NextResponse.json({ text });
  } catch {
    return NextResponse.json(
      { error: "ارتباط با سرور یا OpenRouter برقرار نشد." },
      { status: 500 }
    );
  }
}