import { AppointmentStatus } from "@/lib/types";
import { useLocale } from "@/lib/i18n";

const styles: Record<AppointmentStatus, string> = {
  pending: "bg-amber-50 text-amber-600",
  confirmed: "bg-ink-50 text-ink-600",
  completed: "bg-success-50 text-success-500",
  cancelled: "bg-danger-50 text-danger-500",
};

export default function StatusBadge({ status }: { status: AppointmentStatus }) {
  const { t } = useLocale();
  const labelKey = `status_${status}` as const;
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}>
      {t(labelKey as any)}
    </span>
  );
}
