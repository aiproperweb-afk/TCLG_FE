import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center px-4 text-center">
      <div className="flex flex-col items-center gap-5">
        <p className="font-display text-7xl text-brand">404</p>
        <h1 className="heading-lg text-plum">Page not found</h1>
        <p className="text-ink/70">The page you’re looking for doesn’t exist or has moved.</p>
        <ButtonLink href="/">Back to Home</ButtonLink>
      </div>
    </div>
  );
}
