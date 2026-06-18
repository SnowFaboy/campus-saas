"use client";

import { Globe } from "lucide-react";
import { useLocale } from "@/lib/i18n";

export default function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  const { locale, setLocale } = useLocale();

  return (
    <header className="flex flex-col gap-1 border-b border-ink-100 bg-white px-6 py-5 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="font-display text-xl font-bold text-ink-800">{title}</h1>
        {subtitle && <p className="mt-0.5 text-sm text-ink-400">{subtitle}</p>}
      </div>
      <button
        onClick={() => setLocale(locale === "zh" ? "en" : "zh")}
        className="focus-ring mt-3 flex w-fit items-center gap-1.5 rounded-full border border-ink-100 bg-ink-50 px-3 py-1.5 text-xs font-medium text-ink-600 hover:bg-ink-100 md:mt-0"
      >
        <Globe size={14} />
        {locale === "zh" ? "中文" : "English"}
      </button>
    </header>
  );
}
