export default function Loading() {
  return (
    <div className="grid min-h-[60dvh] place-items-center" role="status" aria-label="Loading">
      <span className="size-10 animate-spin rounded-full border-4 border-brand/20 border-t-brand" />
    </div>
  );
}
