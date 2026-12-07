"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Digest links this report to the server log entry; no user data is included.
    console.error("ui.error", error.digest ?? error.name);
  }, [error]);

  return (
    <main className="grid min-h-[100svh] place-items-center px-6">
      <div className="raised max-w-[460px] p-9 text-center">
        <h1 className="mb-3 text-[32px]">Something went wrong</h1>
        <p className="mb-6 text-[var(--mu)]">
          The page hit an unexpected problem. You can try again or head back to
          the start.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="neu-btn neu-btn-primary">
            Try again
          </button>
          <Link href="/" className="neu-btn">
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
