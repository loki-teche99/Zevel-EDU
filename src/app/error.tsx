"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="ruled">
      <div className="mx-auto flex min-h-[70vh] w-full max-w-[1400px] flex-col justify-center px-5 py-24 md:px-10">
        <span className="eyebrow text-navy">Something went wrong</span>
        <h1 className="display-tight mt-6 max-w-3xl text-[clamp(2.2rem,5vw,4.25rem)] text-ink">
          The page could not be loaded
        </h1>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate">
          That is on us, not you. Try again, and if it keeps happening let us know and we will look
          into it.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-amber px-7 py-3.5 text-[15px] font-semibold text-ink transition-transform duration-300 ease-settle hover:-translate-y-0.5"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-full border border-ink/20 px-7 py-3.5 text-[15px] font-semibold text-ink transition-colors duration-300 hover:border-navy hover:text-navy"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
