"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

/* ------------------------------------------------------------------ */
/*  Types                                                                */
/* ------------------------------------------------------------------ */

interface MarqueeTrackProps {
  images: string[]
}

/* ------------------------------------------------------------------ */
/*  One image tile                                                       */
/* ------------------------------------------------------------------ */

function ImageTile({ src, index }: { src: string; index: number }) {
  const [clicked, setClicked] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [errored, setErrored] = useState(false)

  if (errored) return null

  return (
    <motion.div
      onClick={() => {
        setClicked(true)
        setTimeout(() => setClicked(false), 400)
      }}
      animate={clicked ? { scale: 1.08 } : { scale: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className="relative h-48 w-72 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-neutral-800 shadow-lg shadow-black/30 select-none sm:h-56 sm:w-80"
      style={{ willChange: "transform" }}
    >
      {/* shimmer skeleton shown until image loads */}
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-neutral-800 via-neutral-700 to-neutral-800 bg-[length:200%_100%]" />
      )}

      <Image
        src={src}
        alt={`Equipment image ${index + 1}`}
        fill
        sizes="(max-width: 640px) 288px, 320px"
        className={`object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
      />

      {/* subtle dark-to-transparent gradient overlay at the bottom */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />

      {/* click ripple ring */}
      <AnimatePresence>
        {clicked && (
          <motion.div
            key="ring"
            initial={{ opacity: 0.6, scale: 0.7 }}
            animate={{ opacity: 0, scale: 1.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 rounded-2xl ring-4 ring-white/40"
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  One marquee row                                                      */
/* ------------------------------------------------------------------ */

function MarqueeRow({
  images,
  reverse = false,
  speed = 40,
}: {
  images: string[]
  reverse?: boolean
  speed?: number
}) {
  // Duplicate enough times so there is never a gap at any screen width
  const repeated = [...images, ...images, ...images]
  const duration = repeated.length * speed

  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <motion.div
        className="flex gap-4 pr-4"
        animate={{ x: reverse ? ["0%", "33.333%"] : ["0%", "-33.333%"] }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        style={{ willChange: "transform" }}
      >
        {repeated.map((src, i) => (
          <ImageTile key={`${src}-${i}`} src={src} index={i} />
        ))}
      </motion.div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Exported client component                                            */
/* ------------------------------------------------------------------ */

export function MarqueeTrack({ images }: MarqueeTrackProps) {
  if (images.length === 0) return null

  // Split into two rows for a staggered two-row layout
  const mid = Math.ceil(images.length / 2)
  const rowA = images.slice(0, mid)
  const rowB = images.slice(mid)

  // If only one row of images, use all for both rows
  const top = rowA.length > 0 ? rowA : images
  const bottom = rowB.length > 0 ? rowB : images

  return (
    <div className="flex flex-col gap-4">
      <MarqueeRow images={top} speed={35} />
      <MarqueeRow images={bottom} reverse speed={45} />
    </div>
  )
}
