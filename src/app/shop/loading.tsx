export default function ShopLoading() {
  return (
    <div
      className="cinema-gradient px-6 pb-24 pt-32 md:px-8 md:pt-36"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="mx-auto max-w-7xl">
        <div className="skeleton h-3 w-20" />
        <div className="skeleton mt-5 h-12 w-full max-w-xl" />
        <div className="skeleton mt-4 h-5 w-full max-w-lg" />
        <div className="mt-12 flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:justify-between">
          <div className="skeleton h-12 w-full max-w-md" />
          <div className="skeleton h-12 w-40" />
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">
          <div className="hidden space-y-4 lg:block">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="skeleton h-4 w-full" />
            ))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="overflow-hidden border border-line">
                <div className="skeleton aspect-[4/3]" />
                <div className="space-y-3 border-t border-line p-5">
                  <div className="skeleton h-5 w-2/3" />
                  <div className="skeleton h-4 w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">Loading shop…</span>
    </div>
  );
}
