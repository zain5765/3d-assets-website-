export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-8 md:pt-36" aria-busy="true" aria-live="polite">
      <div className="skeleton h-3 w-24" />
      <div className="skeleton mt-6 h-12 w-full max-w-lg" />
      <div className="skeleton mt-4 h-5 w-full max-w-md" />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="overflow-hidden border border-line">
            <div className="skeleton aspect-[4/3]" />
            <div className="space-y-3 border-t border-line p-5">
              <div className="skeleton h-5 w-2/3" />
              <div className="skeleton h-4 w-full" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading page…</span>
    </div>
  );
}
