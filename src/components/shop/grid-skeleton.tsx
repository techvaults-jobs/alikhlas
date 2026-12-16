export function GridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:ml-[280px]" aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="animate-pulse space-y-3">
          <div className="aspect-[4/5] rounded-2xl bg-sand" />
          <div className="h-3 w-1/3 rounded bg-sand" />
          <div className="h-4 w-3/4 rounded bg-sand" />
          <div className="h-5 w-1/2 rounded bg-sand" />
        </div>
      ))}
    </div>
  );
}
