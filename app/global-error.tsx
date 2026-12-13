"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#0a0a0a", color: "#fafafa" }}>
        <div style={{ display: "flex", minHeight: "100vh", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, textAlign: "center" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>Something went wrong</h1>
          <button
            onClick={reset}
            style={{ padding: "8px 24px", border: "1px solid currentColor", borderRadius: 999, background: "transparent", color: "inherit", cursor: "pointer" }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
