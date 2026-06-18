"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import { useLocale } from "@/lib/i18n";
import { appointmentTypes } from "@/lib/mockData";

interface FormState {
  name: string;
  phone: string;
  type: string;
  date: string;
  time: string;
  note: string;
}

const timeSlots = ["09:00-09:30", "10:00-10:30", "13:30-14:00", "15:00-15:30", "16:30-17:00"];

const initialState: FormState = {
  name: "",
  phone: "",
  type: appointmentTypes[0],
  date: "",
  time: timeSlots[0],
  note: "",
};

export default function NewAppointmentPage() {
  const { t } = useLocale();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = t("form_err_required");
    if (!/^1\d{10}$/.test(form.phone.trim())) next.phone = t("form_err_phone");
    if (!form.date) next.date = t("form_err_required");
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header title={t("form_title")} />
        <main className="flex flex-1 items-center justify-center p-6">
          <div className="flex max-w-sm flex-col items-center rounded-xl border border-ink-100 bg-white p-8 text-center shadow-card">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success-50 text-success-500">
              <CheckCircle2 size={24} />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-ink-800">{t("form_success_title")}</h2>
            <p className="mt-1 text-sm text-ink-400">{t("form_success_desc")}</p>
            <Link
              href="/appointments"
              className="focus-ring mt-6 flex items-center gap-1.5 rounded-lg bg-ink-800 px-4 py-2 text-sm font-medium text-white hover:bg-ink-900"
            >
              <ArrowLeft size={15} />
              {t("form_back")}
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header title={t("form_title")} subtitle={t("form_subtitle")} />
      <main className="flex-1 p-6">
        <form onSubmit={handleSubmit} className="max-w-xl space-y-5 rounded-xl border border-ink-100 bg-white p-6 shadow-card">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-600">{t("form_name")}</label>
            <input
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              className={`focus-ring w-full rounded-lg border px-3 py-2 text-sm ${
                errors.name ? "border-danger-500" : "border-ink-100"
              }`}
            />
            {errors.name && <p className="mt-1 text-xs text-danger-500">{errors.name}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-600">{t("form_phone")}</label>
            <input
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="138xxxxxxxx"
              className={`focus-ring w-full rounded-lg border px-3 py-2 text-sm ${
                errors.phone ? "border-danger-500" : "border-ink-100"
              }`}
            />
            {errors.phone && <p className="mt-1 text-xs text-danger-500">{errors.phone}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink-600">{t("form_type")}</label>
              <select
                value={form.type}
                onChange={(e) => update("type", e.target.value)}
                className="focus-ring w-full rounded-lg border border-ink-100 px-3 py-2 text-sm"
              >
                {appointmentTypes.map((tp) => (
                  <option key={tp} value={tp}>
                    {tp}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink-600">{t("form_time")}</label>
              <select
                value={form.time}
                onChange={(e) => update("time", e.target.value)}
                className="focus-ring w-full rounded-lg border border-ink-100 px-3 py-2 text-sm"
              >
                {timeSlots.map((ts) => (
                  <option key={ts} value={ts}>
                    {ts}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-600">{t("form_date")}</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => update("date", e.target.value)}
              className={`focus-ring w-full rounded-lg border px-3 py-2 text-sm ${
                errors.date ? "border-danger-500" : "border-ink-100"
              }`}
            />
            {errors.date && <p className="mt-1 text-xs text-danger-500">{errors.date}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-600">{t("form_note")}</label>
            <textarea
              value={form.note}
              onChange={(e) => update("note", e.target.value)}
              rows={3}
              className="focus-ring w-full rounded-lg border border-ink-100 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="focus-ring rounded-lg bg-ink-800 px-5 py-2 text-sm font-medium text-white hover:bg-ink-900"
            >
              {t("form_submit")}
            </button>
            <Link href="/appointments" className="focus-ring rounded-lg px-4 py-2 text-sm font-medium text-ink-400 hover:text-ink-600">
              {t("form_cancel")}
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
}
