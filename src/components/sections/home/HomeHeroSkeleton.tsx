/** Loading placeholder for the home hero + achievements strip (matches their layout to avoid layout shift). */
export function HomeHeroSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading">
      <section className="relative isolate flex min-h-[520px] w-full items-end overflow-clip bg-neutral-900 md:min-h-[572px]">
        <div className="shimmer absolute inset-0 -z-10 opacity-20" />
        <div className="mx-auto flex w-full max-w-[943px] flex-col items-center gap-12 px-16 pt-24 pb-14 md:gap-[90px] md:px-4 md:pb-20">
          <div className="shimmer h-[100px] w-[300px] rounded-full opacity-30 md:h-[147px] md:w-[425px]" />
          <div className="flex w-full flex-col gap-3">
            <div className="shimmer h-5 w-28 rounded-md opacity-40" />
            <div className="shimmer h-10 w-4/5 rounded-md opacity-40 md:h-14" />
            <div className="shimmer h-7 w-3/5 rounded-md opacity-40 md:h-9" />
          </div>
        </div>
      </section>

      <section className="container-site py-14 md:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-center lg:gap-[58px]">
          <div className="shimmer h-6 w-40 shrink-0 rounded-md" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-[30px]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col gap-2 border-l border-plum/15 py-3 pl-5 lg:w-[280px]">
                <div className="shimmer h-10 w-24 rounded-md md:h-12" />
                <div className="shimmer h-5 w-40 rounded-md" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
