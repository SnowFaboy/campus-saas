"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import Header from "@/components/Header";
import StatusBadge from "@/components/StatusBadge";
import EmptyState from "@/components/EmptyState";
import TableSkeleton from "@/components/TableSkeleton";
import { useLocale } from "@/lib/i18n";
import { mockAppointments, appointmentTypes } from "@/lib/mockData";
import { AppointmentStatus } from "@/lib/types";

const statusOptions: AppointmentStatus[] = ["pending", "confirmed", "completed", "cancelled"];

export default function AppointmentsPage() {
  const { t } = useLocale();
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string>("all");
  const [type, setType] = useState<string>("all");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const filtered = useMemo(() => {
    return mockAppointments.filter((a) => {
      const matchQuery =
        query.trim() === "" ||
        a.studentName.includes(query.trim()) ||
        a.phone.includes(query.trim());
      const matchStatus = status === "all" || a.status === status;
      const matchType = type === "all" || a.type === type;
      return matchQuery && matchStatus && matchType;
    });
  }, [query, status, type]);

  const resetFilters = () => {
    setQuery("");
    setStatus("all");
    setType("all");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header title={t("appointments_title")} subtitle={t("appointments_subtitle")} />
      <main className="flex-1 space-y-4 p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:max-w-xs">
              <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("search_placeholder")}
                className="focus-ring w-full rounded-lg border border-ink-100 bg-white py-2 pl-9 pr-3 text-sm text-ink-800 placeholder:text-ink-400"
              />
            </div>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="focus-ring rounded-lg border border-ink-100 bg-white px-3 py-2 text-sm text-ink-600"
            >
              <option value="all">{t("filter_status_all")}</option>
              {statusOptions.map((s) => (
                <option key={s} value={s}>
                  {t(`status_${s}` as any)}
                </option>
              ))}
            </select>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="focus-ring rounded-lg border border-ink-100 bg-white px-3 py-2 text-sm text-ink-600"
            >
              <option value="all">{t("filter_type_all")}</option>
              {appointmentTypes.map((tp) => (
                <option key={tp} value={tp}>
                  {tp}
                </option>
              ))}
            </select>
          </div>
          <Link
            href="/appointments/new"
            className="focus-ring flex items-center justify-center gap-1.5 rounded-lg bg-ink-800 px-4 py-2 text-sm font-medium text-white hover:bg-ink-900"
          >
            <Plus size={16} />
            {t("new_appointment")}
          </Link>
        </div>

        {loading ? (
          <TableSkeleton rows={8} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title={t("empty_title")}
            description={t("empty_desc")}
            actionLabel={t("empty_clear")}
            onAction={resetFilters}
          />
        ) : (
          <div className="overflow-x-auto rounded-xl border border-ink-100 bg-white shadow-card">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-ink-100 text-xs uppercase tracking-wide text-ink-400">
                  <th className="px-4 py-3 font-medium">{t("table_student")}</th>
                  <th className="px-4 py-3 font-medium">{t("table_phone")}</th>
                  <th className="px-4 py-3 font-medium">{t("table_type")}</th>
                  <th className="px-4 py-3 font-medium">{t("table_date")}</th>
                  <th className="px-4 py-3 font-medium">{t("table_time")}</th>
                  <th className="px-4 py-3 font-medium">{t("table_status")}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a) => (
                  <tr key={a.id} className="border-b border-ink-50 last:border-0 hover:bg-ink-50/50">
                    <td className="px-4 py-3 font-medium text-ink-800">{a.studentName}</td>
                    <td className="px-4 py-3 text-ink-600">{a.phone}</td>
                    <td className="px-4 py-3 text-ink-600">{a.type}</td>
                    <td className="px-4 py-3 text-ink-600">{a.date}</td>
                    <td className="px-4 py-3 text-ink-600">{a.timeSlot}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={a.status} />
                    </td>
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
