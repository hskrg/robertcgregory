"use client";

import { useEffect } from "react";

/**
 * PLAT-649: the error screen, with a reference to paste into a report (the Pavilion pattern:
 * the digest matches the Vercel runtime log line). No stack or message is shown.
 */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[rcg] page error", error.digest || "", error.message);
  }, [error]);
  return (
    <main id="main-content" style={{ maxWidth: 560, margin: "15vh auto", padding: "0 16px" }}>
      <h1>Something went wrong</h1>
      <p>This page hit an error. Try again, and if it keeps happening, send me this reference.</p>
      {error.digest ? (
        <p>
          Reference: <code>{error.digest}</code>
        </p>
      ) : null}
      <button type="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
