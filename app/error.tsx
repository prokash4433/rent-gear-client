"use client"

import { useEffect } from "react"
import Link from "next/link"

import { House, RefreshCcw, TriangleAlert } from "lucide-react"

import { Button } from "@/components/ui/button"

type ErrorPageProps = {
  error: unknown
  retry: () => void
}

/**
 * Root error boundary (app/error.tsx). Catches any render failure below the
 * root layout and offers a way out — `retry()` re-renders the segment that
 * failed, while the navbar and footer around it stay intact.
 */
export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  const message = error instanceof Error ? error.message : null

  return (
    <section
      role="alert"
      className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden px-4 py-24"
    >
      {/* Same warm corner glow as the loading state. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(240,181,1,0.15),transparent_45%)]"
      />

      <div className="relative w-full max-w-md rounded-3xl border border-border bg-card p-6 text-center shadow-xl sm:p-8">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand text-neutral-900 shadow-lg shadow-amber-500/25">
          <TriangleAlert aria-hidden="true" className="size-7" />
        </span>

        <h1 className="mt-5 text-xl font-bold tracking-tight sm:text-2xl">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          We hit a snag while loading this page. It is usually temporary — try
          again, or head back home.
        </p>

        {message ? (
          <p className="mt-4 rounded-xl border border-border bg-muted px-3 py-2 text-left font-mono text-xs break-words text-muted-foreground">
            {message}
          </p>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            onClick={() => retry()}
            className="h-11 bg-brand px-6 text-neutral-900 hover:bg-brand-hover"
          >
            <RefreshCcw aria-hidden="true" />
            Try again
          </Button>
          <Button
            render={<Link href="/" />}
            variant="outline"
            className="h-11 px-6"
          >
            <House aria-hidden="true" />
            Back to home
          </Button>
        </div>
      </div>
    </section>
  )
}
