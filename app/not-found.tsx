import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-6xl font-bold tracking-tighter">404</h1>
      <p className="text-lg text-muted-foreground">Page not found.</p>
      <Link
        href="/"
        className="mt-2 rounded-full border border-current px-6 py-2 text-sm transition-colors hover:bg-foreground hover:text-background"
      >
        Back home
      </Link>
    </div>
  );
}
