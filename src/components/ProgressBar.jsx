export default function ProgressBar({ resolved, total }) {
  const pct = total > 0 ? (resolved / total) * 100 : 0;

  return (
    <div className="px-5 mb-5">
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-sm font-semibold text-text-primary">
          {resolved} of {total} resolved
        </span>
        <span className="text-xs text-text-tertiary font-medium">
          {Math.round(pct)}%
        </span>
      </div>
      <div className="h-1.5 bg-bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-green rounded-full transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
