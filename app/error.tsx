"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-4xl font-bold tracking-tighter">Something went wrong</h1>
      <p className="text-lg text-muted-foreground">An unexpected error occurred.</p>
      <button
        onClick={reset}
        className="mt-2 rounded-full border border-current px-6 py-2 text-sm transition-colors hover:bg-foreground hover:text-background"
      >
        Try again
      </button>
    </div>
  );
}
