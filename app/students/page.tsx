"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Header from "@/components/Header";
import EmptyState from "@/components/EmptyState";
import { useLocale } from "@/lib/i18n";
import { mockStudents } from "@/lib/mockData";

export default function StudentsPage() {
  const { t } = useLocale();
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      mockStudents.filter(
        (s) =>
          query.trim() === "" ||
          s.name.includes(query.trim()) ||
          s.studentId.includes(query.trim())
      ),
    [query]
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header title={t("students_title")} subtitle={t("students_subtitle")} />
      <main className="flex-1 space-y-4 p-6">
        <div className="relative max-w-xs">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search_placeholder")}
            className="focus-ring w-full rounded-lg border border-ink-100 bg-white py-2 pl-9 pr-3 text-sm placeholder:text-ink-400"
          />
        </div>

        {filtered.length === 0 ? (
          <EmptyState title={t("empty_title")} description={t("empty_desc")} />
        ) : (
          <div className="overflow-x-auto rounded-xl border border-ink-100 bg-white shadow-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-ink-100 text-xs uppercase tracking-wide text-ink-400">
                  <th className="px-4 py-3 font-medium">{t("table_student")}</th>
                  <th className="px-4 py-3 font-medium">{t("table_studentid")}</th>
                  <th className="px-4 py-3 font-medium">{t("table_college")}</th>
                  <th className="px-4 py-3 font-medium">{t("table_phone")}</th>
                  <th className="px-4 py-3 font-medium">{t("table_count")}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.id} className="border-b border-ink-50 last:border-0 hover:bg-ink-50/50">
                    <td className="px-4 py-3 font-medium text-ink-800">{s.name}</td>
                    <td className="px-4 py-3 text-ink-600">{s.studentId}</td>
                    <td className="px-4 py-3 text-ink-600">{s.college}</td>
                    <td className="px-4 py-3 text-ink-600">{s.phone}</td>
                    <td className="px-4 py-3 text-ink-600">{s.appointmentsCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
