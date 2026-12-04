"use client";

import Link from "next/link";
import { ArrowLeft, Home, SearchX } from "lucide-react";

const NotFound = () => {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-background px-5 py-16 text-foreground transition-colors duration-300">
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-primary/10 text-primary">
          <SearchX size={42} />
        </div>

        <p className="mt-8 text-sm font-bold uppercase tracking-[4px] text-primary">
          Page Not Found
        </p>

        <h1 className="mt-4 text-7xl font-black tracking-tight md:text-9xl">
          404
        </h1>

        <h2 className="mt-5 text-2xl font-bold md:text-3xl">
          Oops! Lost Your Way?
        </h2>

        <p className="mx-auto mt-4 max-w-md leading-7 text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          Let&apos;s get you back to making a difference!
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <Home size={18} />
            Back to Home
          </Link>

          <Link
            href="/upcoming-events"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-7 py-3.5 font-semibold transition hover:bg-muted"
          >
            <ArrowLeft size={18} />
            Explore Events
          </Link>
        </div>

        <p className="mt-12 text-sm text-muted-foreground">
         © 2026 Survive. Together, We Make a Difference.
        </p>
      </div>
    </main>
  );
};

export default NotFound;