"use client";

/** PLAT-649: last-resort error screen when the root layout itself fails. Same reference rule as app/error.tsx. */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif" }}>
        <main style={{ maxWidth: 560, margin: "15vh auto", padding: "0 16px" }}>
          <h1>Something went wrong</h1>
          <p>The site hit an error. Try again, and if it keeps happening, send me this reference.</p>
          {error.digest ? (
            <p>
              Reference: <code>{error.digest}</code>
            </p>
          ) : null}
          <button type="button" onClick={reset}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
