export default function Loading() {
  return (
    <div className="container-site grid min-h-[60dvh] place-items-center py-16" role="status" aria-label="Loading">
      <div className="flex w-full max-w-[720px] flex-col items-center gap-6">
        <div className="relative size-16">
          <span className="absolute inset-0 animate-spin rounded-full border-4 border-brand/20 border-t-brand" />
          <span className="absolute inset-2.5 animate-ping rounded-full bg-brand/30" />
        </div>
        <div className="shimmer h-6 w-2/3 rounded-md" />
        <div className="shimmer h-4 w-full rounded-md" />
        <div className="shimmer h-4 w-5/6 rounded-md" />
        <div className="grid w-full grid-cols-3 gap-4 pt-4">
          <div className="shimmer h-32 rounded-xl" />
          <div className="shimmer h-32 rounded-xl" />
          <div className="shimmer h-32 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
