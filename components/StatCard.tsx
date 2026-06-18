import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: "ink" | "amber" | "success";
  delta?: string;
}

const toneStyles: Record<string, string> = {
  ink: "bg-ink-50 text-ink-800",
  amber: "bg-amber-50 text-amber-600",
  success: "bg-success-50 text-success-500",
};

export default function StatCard({ label, value, icon: Icon, tone = "ink", delta }: StatCardProps) {
  return (
    <div className="rounded-xl border border-ink-100 bg-white p-5 shadow-card">
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium text-ink-400">{label}</span>
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${toneStyles[tone]}`}>
          <Icon size={18} />
        </div>
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="font-display text-2xl font-bold text-ink-800">{value}</span>
        {delta && <span className="text-xs font-medium text-success-500">{delta}</span>}
      </div>
    </div>
  );
}
