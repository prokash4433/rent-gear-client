"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion"
import {
  ArrowRight,
  BarChart3,
  Bot,
  ChevronRight,
  Package,
  Plus,
  Receipt,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Users,
} from "lucide-react"

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                    */
/* ------------------------------------------------------------------ */

const easeOut = [0.22, 1, 0.36, 1] as [number, number, number, number]

/** Headline: each line slides up from behind a mask. */
const lineReveal: Variants = {
  hidden: { y: "110%" },
  visible: (i: number) => ({
    y: "0%",
    transition: { delay: 0.15 + i * 0.12, duration: 0.8, ease: easeOut },
  }),
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: 0.4 + i * 0.12, duration: 0.7, ease: easeOut },
  }),
}

const cardStagger: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: 0.05 + i * 0.07, duration: 0.55, ease: easeOut },
  }),
}

const mockupIn: Variants = {
  hidden: { opacity: 0, x: 60, scale: 0.96 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { delay: 0.3, duration: 0.9, ease: easeOut },
  },
}

const floatAnimate = { y: [0, -6, 0] as number[] }
const floatTransition = {
  duration: 4,
  repeat: Infinity,
  ease: "easeInOut" as const,
}

/** Count-up number used inside the revenue card. */
function CountUp({ to, run }: { to: number; run: boolean }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!run) return
    const controls = animate(0, to, {
      duration: 1.8,
      delay: 0.9,
      ease: easeOut,
      onUpdate: (v) => setVal(v),
    })
    return () => controls.stop()
  }, [run, to])
  return <>{val.toFixed(1)}</>
}

/* ------------------------------------------------------------------ */
/*  Static data                                                          */
/* ------------------------------------------------------------------ */

const bannerCards = [
  {
    icon: Package,
    value: "10,000+",
    label: "Listed Equipment",
    iconColor: "text-amber-600 dark:text-amber-300",
    bgColor: "bg-amber-400/15",
  },
  {
    icon: Users,
    value: "500+",
    label: "Verified Suppliers",
    iconColor: "text-sky-600 dark:text-sky-300",
    bgColor: "bg-sky-400/15",
  },
  {
    icon: Shield,
    value: "50+",
    label: "Categories",
    iconColor: "text-emerald-600 dark:text-emerald-300",
    bgColor: "bg-emerald-400/15",
  },
  {
    icon: Bot,
    value: "AI-Powered",
    label: "Smart Matching",
    iconColor: "text-violet-600 dark:text-violet-300",
    bgColor: "bg-violet-400/15",
  },
  {
    icon: ShieldCheck,
    value: "100%",
    label: "Secure Payments",
    iconColor: "text-rose-600 dark:text-rose-300",
    bgColor: "bg-rose-400/15",
  },
]

const sidebarItems = [
  { icon: ShoppingBag, label: "Rentals", active: true },
  { icon: BarChart3, label: "Analytics", active: false },
  { icon: Receipt, label: "Invoices", active: false },
]

const quotes = [
  { title: "New Quote Request", meta: "Excavator · 5-day rental · Singapore" },
  { title: "New Quote Request", meta: "Crane 50t · 2-week rental · Malaysia" },
  { title: "New Quote Request", meta: "Forklift · 30-day rental · Thailand" },
]

const bars = [40, 60, 45, 70, 55, 80, 65, 90]

/* ================================================================== */
/*  COMPONENT                                                            */
/* ================================================================== */

const DiscoveryAnimation = () => {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const reduce = useReducedMotion()
  const state = inView ? "visible" : "hidden"

  /* ---- rotating quote notification ---- */
  const [quoteIdx, setQuoteIdx] = useState(0)
  useEffect(() => {
    if (!inView || reduce) return
    const t = setInterval(
      () => setQuoteIdx((i) => (i + 1) % quotes.length),
      3200
    )
    return () => clearInterval(t)
  }, [inView, reduce])

  /* ---- 3D tilt on the mockup ---- */
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 110, damping: 18 })
  const sy = useSpring(my, { stiffness: 110, damping: 18 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7])
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7])

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const handleLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const float = reduce ? undefined : floatAnimate

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden"
      style={{
        background: "var(--showcase-gradient)",
      }}
    >
      {/* ── ambient background ── */}
      {/* soft amber glow rising from the bottom (matches the gradient) */}
      <motion.div
        aria-hidden
        animate={reduce ? undefined : { opacity: [0.55, 0.9, 0.55], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-48 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(245,158,11,0.28), rgba(245,158,11,0) 70%)",
        }}
      />
      {/* drifting orb, top right */}
      <motion.div
        aria-hidden
        animate={reduce ? undefined : { x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-40 -right-32 -z-10 h-[420px] w-[420px] rounded-full bg-amber-500/10 blur-3xl"
      />
      {/* fine grid that fades out toward the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--showcase-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--showcase-grid-line) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        {/* ── stat cards row ── */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {bannerCards.map((card, i) => (
            <motion.div
              key={card.label}
              custom={i}
              variants={cardStagger}
              initial="hidden"
              animate={state}
              whileHover={reduce ? undefined : { y: -4 }}
              className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] px-4 py-3.5 backdrop-blur-md transition-colors duration-300 hover:border-amber-400/50 dark:hover:border-amber-400/30 hover:bg-white/90 dark:hover:bg-white/[0.07]"
            >
              {/* light sweep on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-black/5 dark:via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
              />
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${card.bgColor}`}
              >
                <card.icon className={`size-5 ${card.iconColor}`} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-neutral-900 dark:text-white">{card.value}</p>
                <p className="truncate text-[11px] text-neutral-600 dark:text-neutral-400">
                  {card.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── hero content ── */}
        <div className="mt-14 flex flex-col items-center gap-12 lg:mt-20 lg:flex-row lg:items-center lg:gap-14">
          {/* ====== LEFT — copy ====== */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-[3.6rem]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  custom={0}
                  variants={lineReveal}
                  initial="hidden"
                  animate={state}
                  className="block"
                >
                  From Discovery
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  custom={1}
                  variants={lineReveal}
                  initial="hidden"
                  animate={state}
                  className="block bg-gradient-to-r from-neutral-900 via-amber-600 to-amber-500 dark:from-white dark:via-amber-200 dark:to-amber-400 bg-clip-text text-transparent"
                >
                  to Sales Ready
                </motion.span>
              </span>
            </h1>

            <motion.p
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate={state}
              className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-neutral-700/90 dark:text-neutral-300/80 sm:text-base lg:mx-0"
            >
              Your website should not be a static brochure. Rent Gear helps
              suppliers build structured, searchable, multilingual, AI-ready
              product pages — in minutes.
            </motion.p>

            <motion.div
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={state}
            >
              <Link
                href="/browse-equipments"
                className="group relative mt-8 inline-flex items-center gap-2 overflow-hidden rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-neutral-900 shadow-lg shadow-amber-500/25 transition-all hover:bg-brand-hover hover:shadow-xl hover:shadow-amber-500/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:focus-visible:outline-amber-300"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-all duration-700 group-hover:left-[150%]"
                />
                <span className="relative">See All Equipment</span>
                <ArrowRight className="relative size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* ====== RIGHT — animated dashboard mockup ====== */}
          <motion.div
            variants={mockupIn}
            initial="hidden"
            animate={state}
            className="relative w-full lg:w-[55%]"
            style={{ perspective: 1200 }}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
          >
            {/* glow behind the window */}
            <div
              aria-hidden
              className="absolute inset-6 -z-10 rounded-[2rem] bg-amber-500/20 blur-3xl"
            />

            <motion.div
              style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative"
            >
              {/* rotating light border */}
              <div className="relative overflow-hidden rounded-2xl p-px shadow-2xl shadow-black/15 dark:shadow-black/70">
                {!reduce && (
                  <motion.div
                    aria-hidden
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-full"
                    style={{
                      background:
                        "conic-gradient(from 0deg, transparent 0deg, transparent 280deg, rgba(251,191,36,0.9) 330deg, transparent 360deg)",
                    }}
                  />
                )}
                <div className="absolute inset-0 rounded-2xl bg-black/5 dark:bg-white/10" />

                {/* browser window frame */}
                <div className="relative overflow-hidden rounded-[15px] bg-neutral-950/95 backdrop-blur-xl">
                  {/* title bar */}
                  <div className="flex items-center gap-2 border-b border-white/5 px-4 py-2.5">
                    <span className="size-3 rounded-full bg-red-500/90" />
                    <span className="size-3 rounded-full bg-yellow-400/90" />
                    <span className="size-3 rounded-full bg-green-500/90" />
                    <span className="ml-2 flex-1 rounded-md bg-white/5 px-3 py-1 text-[10px] text-neutral-400">
                      rentgear.com/your-store
                    </span>
                    <span className="flex items-center gap-1.5 text-[10px] font-medium text-neutral-400">
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                      </span>
                      AI Webstore Live
                    </span>
                  </div>

                  {/* body: sidebar + main */}
                  <div className="flex min-h-[320px] sm:min-h-[360px]">
                    {/* sidebar */}
                    <div className="hidden w-36 shrink-0 border-r border-white/5 p-3 sm:block">
                      <div className="mb-3 flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold tracking-wide text-neutral-500 uppercase">
                          Webstore
                        </span>
                        <ChevronRight className="size-3 text-neutral-600" />
                      </div>
                      <div className="mb-3 rounded-md border border-white/10 px-2 py-1.5 text-[9px] text-neutral-500">
                        Store Bu... ▾
                      </div>
                      <nav className="space-y-0.5">
                        {sidebarItems.map((item, i) => (
                          <motion.div
                            key={item.label}
                            initial={{ opacity: 0, x: -10 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.8 + i * 0.1, duration: 0.5, ease: easeOut }}
                            className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[10px] font-medium ${item.active
                                ? "bg-amber-400/10 text-amber-300"
                                : "text-neutral-500"
                              }`}
                          >
                            <item.icon className="size-3" />
                            {item.label}
                          </motion.div>
                        ))}
                      </nav>
                      <div className="mt-3 flex items-center gap-2 px-2 py-1 text-[10px] text-neutral-600">
                        <Receipt className="size-3" />
                        Billing
                      </div>
                    </div>

                    {/* main content area */}
                    <div className="flex-1 overflow-hidden p-3 sm:p-4">
                      {/* hero bar inside mockup (with sheen) */}
                      <div className="relative overflow-hidden rounded-xl bg-white/[0.06] p-4">
                        {!reduce && (
                          <motion.span
                            aria-hidden
                            animate={{ x: ["-120%", "320%"] }}
                            transition={{
                              duration: 3.2,
                              repeat: Infinity,
                              repeatDelay: 3,
                              ease: "easeInOut",
                            }}
                            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                          />
                        )}
                        <p className="relative text-[11px] font-semibold text-white">
                          Your AI-powered equipment store
                        </p>
                        <p className="relative mt-1 text-[9px] text-neutral-400">
                          Browse verified machines, compare &amp;
                          <br className="hidden sm:inline" /> send a quote-ready
                          enquiry in one click
                        </p>
                      </div>

                      {/* product cards grid */}
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {/* floating product card */}
                        <motion.div
                          animate={float}
                          transition={floatTransition}
                          className="col-span-1 overflow-hidden rounded-lg border border-white/10 bg-white/[0.05]"
                        >
                          <div className="h-14 bg-gradient-to-br from-amber-700/70 to-amber-500/30" />
                          <div className="p-1.5">
                            <p className="truncate text-[8px] font-semibold text-neutral-200">
                              Hitachi Ma...
                            </p>
                            <p className="text-[7px] text-neutral-500">Composite</p>
                            <p className="text-[7px] text-neutral-500">📍 Malaysia</p>
                          </div>
                        </motion.div>

                        {/* revenue card */}
                        <motion.div
                          animate={float}
                          transition={{ ...floatTransition, delay: 0.4 }}
                          className="col-span-2 rounded-lg border border-white/10 bg-white/[0.05] p-3"
                        >
                          <p className="text-[9px] text-neutral-400">Monthly Revenue</p>
                          <div className="mt-1 flex items-end gap-2">
                            <span className="text-lg font-bold text-white tabular-nums">
                              $<CountUp to={82.5} run={inView} />k
                            </span>
                            <span className="mb-0.5 text-[8px] font-medium text-emerald-400">
                              +12.4%
                            </span>
                          </div>
                          <div className="mt-2 flex h-8 items-end gap-1">
                            {bars.map((h, i) => (
                              <motion.div
                                key={i}
                                initial={{ scaleY: 0 }}
                                animate={inView ? { scaleY: 1 } : {}}
                                transition={{
                                  delay: 1 + i * 0.07,
                                  duration: 0.7,
                                  ease: easeOut,
                                }}
                                style={{ height: `${h}%`, originY: 1 }}
                                className="flex-1 rounded-sm bg-gradient-to-t from-amber-600 to-amber-300"
                              />
                            ))}
                          </div>
                        </motion.div>

                        {/* add new card */}
                        <div className="col-span-1 flex flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-white/15 bg-white/[0.02] py-3">
                          <div className="flex size-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-900">
                            <Plus className="size-4" />
                          </div>
                          <p className="text-[8px] text-neutral-500">Add listing</p>
                        </div>

                        {/* AI badge card */}
                        <motion.div
                          animate={float}
                          transition={{ ...floatTransition, delay: 0.8 }}
                          className="col-span-2 flex items-center gap-2 rounded-lg border border-violet-500/30 bg-violet-500/10 p-3"
                        >
                          <div className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white">
                            {!reduce && (
                              <span className="absolute inset-0 animate-ping rounded-full bg-violet-500/50" />
                            )}
                            <Bot className="relative size-4" />
                          </div>
                          <div>
                            <p className="text-[9px] font-semibold text-violet-200">
                              AI Match Found
                            </p>
                            <p className="text-[8px] text-violet-300/80">
                              3 buyers interested in your listing
                            </p>
                          </div>
                        </motion.div>
                      </div>

                      {/* bottom action card — cycles through quote requests */}
                      <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2.5">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={quoteIdx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.4, ease: easeOut }}
                            className="flex items-center justify-between"
                          >
                            <div>
                              <p className="text-[9px] font-semibold text-amber-200">
                                {quotes[quoteIdx].title}
                              </p>
                              <p className="text-[8px] text-amber-400/90">
                                {quotes[quoteIdx].meta}
                              </p>
                            </div>
                            <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-400 text-neutral-900">
                              <ArrowRight className="size-3" />
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default DiscoveryAnimation