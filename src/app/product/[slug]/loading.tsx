export default function ProductLoading() {
  return (
    <div className="bg-canvas px-6 pb-20 pt-28 md:px-8 md:pt-32" aria-busy="true" aria-live="polite">
      <div className="mx-auto max-w-7xl">
        <div className="skeleton h-4 w-28" />
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="space-y-3">
            <div className="skeleton aspect-square w-full" />
            <div className="grid grid-cols-5 gap-2">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="skeleton aspect-square" />
              ))}
            </div>
          </div>
          <div className="space-y-5">
            <div className="skeleton h-3 w-24" />
            <div className="skeleton h-12 w-3/4" />
            <div className="skeleton h-5 w-1/2" />
            <div className="skeleton h-10 w-40" />
            <div className="skeleton h-24 w-full" />
            <div className="grid grid-cols-2 gap-3">
              <div className="skeleton h-12" />
              <div className="skeleton h-12" />
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading product…</span>
    </div>
  );
}
