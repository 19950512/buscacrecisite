const SkeletonCard: React.FC = () => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card">
      {/* Gradient bar skeleton */}
      <div className="h-1.5 w-full animate-pulse bg-border" />

      <div className="p-5 sm:p-6">
        {/* Profile skeleton */}
        <div className="flex items-start gap-4">
          <div className="h-16 w-16 flex-shrink-0 animate-pulse rounded-xl bg-secondary" />
          <div className="flex-1 space-y-2">
            <div className="h-5 w-3/4 animate-pulse rounded-lg bg-secondary" />
            <div className="flex gap-2">
              <div className="h-5 w-16 animate-pulse rounded-full bg-secondary" />
              <div className="h-5 w-24 animate-pulse rounded-full bg-secondary" />
            </div>
          </div>
        </div>

        {/* Info grid skeleton */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="h-16 animate-pulse rounded-lg bg-secondary" />
          <div className="h-16 animate-pulse rounded-lg bg-secondary" />
        </div>

        {/* Contact skeleton */}
        <div className="mt-5 border-t border-border pt-4">
          <div className="mb-3 h-3 w-20 animate-pulse rounded bg-secondary" />
          <div className="flex gap-2">
            <div className="h-8 w-28 animate-pulse rounded-lg bg-secondary" />
            <div className="h-8 w-36 animate-pulse rounded-lg bg-secondary" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;