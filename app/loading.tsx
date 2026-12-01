import { Cog, Wrench } from "lucide-react"

import { Skeleton } from "@/components/ui/skeleton"

/**
 * Instant loading state for every route (app/loading.tsx).
 * It streams from the server while the requested page renders, so it is a
 * Server Component: CSS animations only, no client JS.
 */
export default function Loading() {
  return (
    <section
      role="status"
      aria-live="polite"
      className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center"
    >
      {/* Warm brand glow in the corner — same idea as the auth pages. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(240,181,1,0.18),transparent_45%)]"
      />

      <div className="relative flex flex-col items-center">
        {/* Logo mark: the red cog turns while the wrench stays put. */}
        <div className="relative flex size-24 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute -inset-2 rounded-full bg-brand/20 blur-xl"
          />
          <span className="relative flex size-16 items-center justify-center rounded-full bg-brand shadow-lg shadow-amber-500/30">
            <Cog
              aria-hidden="true"
              className="size-9 animate-spin text-red-600 motion-reduce:animate-none"
            />
            <Wrench
              aria-hidden="true"
              className="absolute size-4 text-neutral-900"
            />
          </span>
        </div>

        <h1 className="mt-6 text-xl font-bold tracking-tight sm:text-2xl">
          Loading your gear
          <span
            aria-hidden="true"
            className="ml-1.5 inline-flex items-end gap-1"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="size-1.5 animate-bounce rounded-full bg-brand motion-reduce:animate-none"
                style={{
                  animationDelay: `${i * 150}ms`,
                  animationFillMode: "both",
                }}
              />
            ))}
          </span>
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Hang tight — the best equipment is on its way.
        </p>

        {/* A peek of the content that is about to arrive. */}
        <div className="mt-8 flex w-52 flex-col gap-3 sm:w-64">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5 self-center" />
          <Skeleton className="h-3 w-3/5 self-center" />
        </div>
      </div>
    </section>
  )
}
