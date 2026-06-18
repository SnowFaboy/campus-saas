import { SearchX } from "lucide-react";

export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-ink-200 bg-white px-6 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-50 text-ink-400">
        <SearchX size={22} />
      </div>
      <h3 className="mt-4 font-display text-base font-semibold text-ink-800">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-ink-400">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="focus-ring mt-5 rounded-lg border border-ink-200 px-4 py-2 text-sm font-medium text-ink-600 hover:bg-ink-50"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
