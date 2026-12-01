import type { Metadata } from "next"
import Link from "next/link"

import { Globe } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Page Not Found | Rent Gear",
  description: "The page you are looking for does not exist.",
}

/**
 * Root 404 page (app/not-found.tsx). Renders for every unmatched URL and
 * for notFound() calls, inside the root layout (navbar + footer intact).
 * It ships with every route, so it stays a Server Component with a plain
 * <Link> — CSS-only motion: a zoom entrance, a continuously scaling ping
 * ring on the badge, and a hover scale on the CTA.
 */
export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
      {/* Warm brand glow — same corner treatment as loading.tsx and error.tsx */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(240,181,1,0.15),transparent_45%)]"
      />

      <div className="relative flex w-full max-w-md animate-in flex-col items-center rounded-3xl border border-border bg-card p-6 text-center shadow-xl duration-500 zoom-in-95 fade-in sm:p-8">
        {/* 404 badge: brand tile with a smooth, endlessly scaling ring */}
        <div className="relative flex size-24 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-3xl bg-brand/25 motion-reduce:animate-none"
          />
          <span className="relative flex size-full items-center justify-center rounded-3xl bg-brand text-3xl font-extrabold tracking-tight text-neutral-900 shadow-lg shadow-amber-500/30">
            404
          </span>
        </div>

        <h1 className="mt-6 text-xl font-bold tracking-tight sm:text-2xl">
          Page not found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Sorry, the page you are looking for does not exist or may have been
          moved.
        </p>

        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: "default" }),
            "mt-6 h-11 w-full gap-2 bg-brand px-8 text-neutral-900 shadow-lg shadow-amber-500/20 hover:scale-105 hover:bg-brand-hover active:scale-95 sm:w-auto"
          )}
        >
          <Globe aria-hidden="true" />
          Go to Website
        </Link>
      </div>
    </section>
  )
}
