                            
export function IdentifyProgress() {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="text-13 text-muted">Letar efter skivan …</p>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          aria-hidden="true"
          className="flex gap-3.5 rounded-button border border-line bg-surface p-3"
        >
          <div className="size-19 flex-none rounded-thumb bg-skeleton motion-safe:animate-pulse" />
          <div className="flex flex-1 flex-col gap-2 pt-1">
            <div className="h-3.5 w-7/10 rounded-thumb bg-skeleton motion-safe:animate-pulse" />
            <div className="h-3 w-1/2 rounded-thumb bg-skeleton motion-safe:animate-pulse" />
            <div className="h-3 w-17/20 rounded-thumb bg-skeleton motion-safe:animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}