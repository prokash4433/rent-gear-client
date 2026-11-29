"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

 
/*  Types                                                                */
 

interface MarqueeTrackProps {
  images: string[]
}

const easeOut = [0.22, 1, 0.36, 1] as [number, number, number, number]

 
/*  One image tile                                                       */
 

function ImageTile({
  src,
  index,
  offset,
}: {
  src: string
  index: number
  offset: boolean
}) {
  const [clicked, setClicked] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [errored, setErrored] = useState(false)

  if (errored) return null

  return (
    <div
      // alternate tiles sit slightly lower for a staggered, more editorial feel
      className={`shrink-0 ${offset ? "mt-6" : "mb-6"}`}
    >
      <motion.div
        onClick={() => {
          setClicked(true)
          setTimeout(() => setClicked(false), 450)
        }}
        animate={clicked ? { scale: 1.06 } : { scale: 1 }}
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 380, damping: 22 }}
        className="group relative h-48 w-72 cursor-pointer select-none rounded-3xl p-px sm:h-56 sm:w-80"
        style={{
          background:
            "linear-gradient(145deg, rgba(255,255,255,0.28), rgba(255,255,255,0.04) 40%, rgba(251,191,36,0.35))",
        }}
      >
        {/* glow that appears on hover */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-4 -z-10 rounded-3xl bg-amber-500/0 blur-2xl transition-all duration-500 group-hover:bg-amber-500/30"
        />

        <div className="relative h-full w-full overflow-hidden rounded-[23px] bg-neutral-900 shadow-xl shadow-black/50">
          {/* skeleton until image loads */}
          {!loaded && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-neutral-800 via-neutral-700 to-neutral-800" />
          )}

          <Image
            src={src}
            alt={`Equipment image ${index + 1}`}
            fill
            sizes="(max-width: 640px) 288px, 320px"
            className={`object-cover transition-all duration-700 ease-out group-hover:scale-110 ${loaded ? "opacity-100" : "opacity-0"
              }`}
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
          />

          {/* tone the photo into the amber palette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1204]/80 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-amber-400/[0.04] mix-blend-overlay" />

          {/* top-left glass chip */}
          <div className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-[10px] font-medium text-white/90 backdrop-blur-md">
            Verified listing
          </div>

          {/* bottom hover action */}
          <div className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between rounded-xl border border-white/15 bg-white/10 px-3 py-2 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="text-xs font-semibold text-white">View equipment</span>
            <span className="flex size-6 items-center justify-center rounded-full bg-amber-400 text-neutral-900">
              <ArrowUpRight className="size-3.5" />
            </span>
          </div>

          {/* light sweep on hover */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
          />

          {/* click ripple */}
          <AnimatePresence>
            {clicked && (
              <motion.div
                key="ring"
                initial={{ opacity: 0.7, scale: 0.8 }}
                animate={{ opacity: 0, scale: 1.4 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 rounded-[23px] ring-4 ring-amber-300/60"
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}

 
/*  One marquee row (CSS animation = smooth + pauses on hover)           */
 

function MarqueeRow({
  images,
  reverse = false,
  secondsPerTile = 7,
  startOffset = false,
}: {
  images: string[]
  reverse?: boolean
  secondsPerTile?: number
  startOffset?: boolean
}) {
  // Make sure one "group" is wide enough to fill big screens
  const minTiles = 8
  const repeat = Math.max(1, Math.ceil(minTiles / images.length))
  const group = Array.from({ length: repeat }, () => images).flat()
  const duration = group.length * secondsPerTile

  const renderGroup = (hidden: boolean) => (
    <div
      className="flex shrink-0 gap-5 pr-5"
      aria-hidden={hidden || undefined}
    >
      {group.map((src, i) => (
        <ImageTile
          key={`${hidden ? "b" : "a"}-${src}-${i}`}
          src={src}
          index={i}
          offset={startOffset ? i % 2 === 0 : i % 2 === 1}
        />
      ))}
    </div>
  )

  return (
    <div className="marquee-row flex overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className="marquee-track flex w-max"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  )
}

 
/*  Exported client component                                            */
 

export function MarqueeTrack({ images }: MarqueeTrackProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const reduce = useReducedMotion()

  if (images.length === 0) return null

  // Split into two rows for a staggered two-row layout
  const mid = Math.ceil(images.length / 2)
  const rowA = images.slice(0, mid)
  const rowB = images.slice(mid)

  // If only one row of images, use all for both rows
  const top = rowA.length > 0 ? rowA : images
  const bottom = rowB.length > 0 ? rowB : images

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden py-16 sm:py-20"
      style={{
        background:
          "linear-gradient(180deg, #0b0b0a 0%, #12100a 35%, #1e1606 70%, #2e1f05 100%)",
      }}
    >
      {/* scoped marquee keyframes */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes marquee-x {
              from { transform: translate3d(0, 0, 0); }
              to   { transform: translate3d(-50%, 0, 0); }
            }
            .marquee-track {
              animation-name: marquee-x;
              animation-timing-function: linear;
              animation-iteration-count: infinite;
              will-change: transform;
            }
            .marquee-row:hover .marquee-track { animation-play-state: paused; }
            @media (prefers-reduced-motion: reduce) {
              .marquee-track { animation: none; }
            }
          `,
        }}
      />

      {/* ambient background */}
      <motion.div
        aria-hidden
        animate={reduce ? undefined : { opacity: [0.5, 0.9, 0.5], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-48 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(245,158,11,0.26), rgba(245,158,11,0) 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, #000 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, #000 30%, transparent 100%)",
        }}
      />

      {/* rows */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: easeOut }}
        className="flex flex-col gap-2"
      >
        <MarqueeRow images={top} secondsPerTile={7} />
        <MarqueeRow images={bottom} reverse secondsPerTile={9} startOffset />
      </motion.div>
    </section>
  )
}