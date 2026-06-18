export default function TableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink-100 bg-white">
      <div className="space-y-3 p-4">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 animate-pulse">
            <div className="h-4 w-28 rounded bg-ink-100" />
            <div className="h-4 w-24 rounded bg-ink-100" />
            <div className="h-4 w-20 rounded bg-ink-100" />
            <div className="h-4 w-16 rounded bg-ink-100" />
            <div className="h-4 w-20 rounded-full bg-ink-100" />
          </div>
        ))}
      </div>
    </div>
  );
}
