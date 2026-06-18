"use client";

import Link from "next/link";
import { CalendarClock, CalendarCheck2, Hourglass, Users2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import StatusBadge from "@/components/StatusBadge";
import { useLocale } from "@/lib/i18n";
import { mockAppointments, weeklyTrend } from "@/lib/mockData";

export default function DashboardPage() {
  const { t } = useLocale();

  const pendingCount = mockAppointments.filter((a) => a.status === "pending").length;
  const completedCount = mockAppointments.filter((a) => a.status === "completed").length;
  const recent = [...mockAppointments]
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 5);

  return (
    <div className="flex min-h-screen flex-col">
      <Header title={t("overview_title")} subtitle={t("overview_subtitle")} />
      <main className="flex-1 space-y-6 p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label={t("stat_total")} value={mockAppointments.length} icon={CalendarClock} tone="ink" delta="+12%" />
          <StatCard label={t("stat_pending")} value={pendingCount} icon={Hourglass} tone="amber" />
          <StatCard label={t("stat_completed")} value={completedCount} icon={CalendarCheck2} tone="success" delta="+8%" />
          <StatCard label={t("stat_users")} value={15} icon={Users2} tone="ink" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-ink-100 bg-white p-5 shadow-card lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-ink-800">{t("trend_title")}</h2>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyTrend} barCategoryGap={28}>
                  <CartesianGrid vertical={false} stroke="#E7EBF3" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#5C6B8A" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#5C6B8A" }} axisLine={false} tickLine={false} width={28} />
                  <Tooltip
                    cursor={{ fill: "#F4F6FA" }}
                    contentStyle={{ borderRadius: 8, border: "1px solid #E7EBF3", fontSize: 12 }}
                  />
                  <Bar dataKey="count" fill="#E8964B" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-ink-100 bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-ink-800">{t("recent_title")}</h2>
              <Link href="/appointments" className="focus-ring text-xs font-medium text-amber-600 hover:underline">
                {t("view_all")}
              </Link>
            </div>
            <ul className="mt-4 space-y-3">
              {recent.map((a) => (
                <li key={a.id} className="flex items-center justify-between border-b border-ink-50 pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium text-ink-800">{a.studentName}</p>
                    <p className="text-xs text-ink-400">{a.type} · {a.date}</p>
                  </div>
                  <StatusBadge status={a.status} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
