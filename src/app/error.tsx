"use client";

import { Button } from "@/components/ui/Button";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="grid min-h-[60dvh] place-items-center px-4 text-center">
      <div className="flex flex-col items-center gap-5">
        <h1 className="heading-lg text-plum">Something went wrong</h1>
        <p className="text-ink/70">Please try again in a moment.</p>
        <Button onClick={reset}>Try again</Button>
      </div>
    </div>
  );
}
