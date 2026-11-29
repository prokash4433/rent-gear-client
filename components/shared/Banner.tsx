"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView, type Variants } from "framer-motion"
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
/*  Animation variants                                                   */
/* ------------------------------------------------------------------ */

const easeOut = [0.22, 1, 0.36, 1] as [number, number, number, number]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: easeOut },
  }),
}

const slideIn: Variants = {
  hidden: { opacity: 0, x: 48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { delay: 0.2, duration: 0.65, ease: easeOut },
  },
}

const cardStagger: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: 0.1 + i * 0.08, duration: 0.5, ease: easeOut },
  }),
}

/** Shared float animation values — split into animate + transition props. */
const floatAnimate = { y: [0, -8, 0] as number[] }
const floatTransition = { duration: 3.5, repeat: Infinity, ease: "easeInOut" as const }

/* ------------------------------------------------------------------ */
/*  Banner stat cards data                                               */
/* ------------------------------------------------------------------ */

const bannerCards = [
  {
    icon: Package,
    value: "10,000+",
    label: "Listed Equipment",
    color: "from-amber-400 to-amber-500",
    iconColor: "text-amber-600",
    bgColor: "bg-amber-50 dark:bg-amber-900/20",
  },
  {
    icon: Users,
    value: "500+",
    label: "Verified Suppliers",
    color: "from-blue-400 to-blue-500",
    iconColor: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
  },
  {
    icon: Shield,
    value: "50+",
    label: "Categories",
    color: "from-emerald-400 to-emerald-500",
    iconColor: "text-emerald-600",
    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
  },
  {
    icon: Bot,
    value: "AI-Powered",
    label: "Smart Matching",
    color: "from-violet-400 to-violet-500",
    iconColor: "text-violet-600",
    bgColor: "bg-violet-50 dark:bg-violet-900/20",
  },
  {
    icon: ShieldCheck,
    value: "100%",
    label: "Secure Payments",
    color: "from-rose-400 to-rose-500",
    iconColor: "text-rose-600",
    bgColor: "bg-rose-50 dark:bg-rose-900/20",
  },
]

/* ------------------------------------------------------------------ */
/*  Sidebar menu items (mockup)                                          */
/* ------------------------------------------------------------------ */

const sidebarItems = [
  { icon: ShoppingBag, label: "Rentals", active: true },
  { icon: BarChart3, label: "Analytics", active: false },
  { icon: Receipt, label: "Invoices", active: false },
]

/* ================================================================== */
/*  MAIN COMPONENT                                                      */
/* ================================================================== */

export function Banner() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#fafafa] dark:bg-neutral-950"
    >
      {/* ── decorative blobs ── */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-amber-200/30 blur-3xl dark:bg-amber-900/20" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-blue-200/20 blur-3xl dark:bg-blue-900/10" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        {/* ── stat cards row ── */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {bannerCards.map((card, i) => (
            <motion.div
              key={card.label}
              custom={i}
              variants={cardStagger}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="group flex items-center gap-3 rounded-2xl border border-neutral-200/80 bg-white px-4 py-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${card.bgColor}`}
              >
                <card.icon className={`size-5 ${card.iconColor}`} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-neutral-900 dark:text-white">
                  {card.value}
                </p>
                <p className="truncate text-[11px] text-neutral-500 dark:text-neutral-400">
                  {card.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── hero content ── */}
        <div className="mt-14 flex flex-col items-center gap-10 lg:mt-16 lg:flex-row lg:items-start lg:gap-14">
          {/* ====== LEFT — copy ====== */}
          <div className="flex-1 text-center lg:text-left">
            <motion.h1
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="text-4xl font-extrabold leading-[1.1] tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-[3.4rem]"
            >
              From Discovery
              <br />
              to Sales Ready
            </motion.h1>

            <motion.p
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="mt-5 max-w-md text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base"
            >
              Your website should not be a static brochure. Rent Gear helps
              suppliers build structured, searchable, multilingual, AI-ready
              product pages — in minutes.
            </motion.p>

            <motion.div
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              <Link
                href="/browse-equipments"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-neutral-900 shadow-lg shadow-amber-200/50 transition-all hover:bg-brand-hover hover:shadow-xl dark:shadow-amber-900/30"
              >
                See All Equipment
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          </div>

          {/* ====== RIGHT — animated dashboard mockup ====== */}
          <motion.div
            variants={slideIn}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative w-full lg:w-[55%]"
          >
            {/* browser window frame */}
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl shadow-neutral-300/40 dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-black/40">
              {/* title bar */}
              <div className="flex items-center gap-2 border-b border-neutral-100 bg-neutral-50 px-4 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
                <span className="size-3 rounded-full bg-red-400" />
                <span className="size-3 rounded-full bg-yellow-400" />
                <span className="size-3 rounded-full bg-green-400" />
                <span className="ml-2 flex-1 rounded-md bg-neutral-100 px-3 py-1 text-[10px] text-neutral-400 dark:bg-neutral-800">
                  rentgear.com/your-store
                </span>
                <span className="text-[10px] font-medium text-neutral-400">
                  AI Webstore Live
                </span>
              </div>

              {/* body: sidebar + main */}
              <div className="flex min-h-[320px] sm:min-h-[360px]">
                {/* sidebar */}
                <div className="hidden w-36 shrink-0 border-r border-neutral-100 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900 sm:block">
                  <div className="mb-3 flex items-center gap-1.5">
                    <span className="text-[10px] font-semibold tracking-wide text-neutral-400 uppercase">
                      Webstore
                    </span>
                    <ChevronRight className="size-3 text-neutral-300" />
                  </div>
                  <div className="mb-3 rounded-md border border-neutral-200 px-2 py-1.5 text-[9px] text-neutral-400 dark:border-neutral-700">
                    Store Bu... ▾
                  </div>
                  <nav className="space-y-0.5">
                    {sidebarItems.map((item) => (
                      <div
                        key={item.label}
                        className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[10px] font-medium ${
                          item.active
                            ? "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                            : "text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
                        }`}
                      >
                        <item.icon className="size-3" />
                        {item.label}
                      </div>
                    ))}
                  </nav>
                  <div className="mt-3 flex items-center gap-2 px-2 py-1 text-[10px] text-neutral-400">
                    <Receipt className="size-3" />
                    Billing
                  </div>
                </div>

                {/* main content area */}
                <div className="flex-1 overflow-hidden p-3 sm:p-4">
                  {/* hero bar inside mockup */}
                  <div className="rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-900 p-4 text-white">
                    <p className="text-[11px] font-semibold">
                      Your AI-powered equipment store
                    </p>
                    <p className="mt-1 text-[9px] text-neutral-400">
                      Browse verified machines, compare &amp;
                      <br className="hidden sm:inline" /> send a quote-ready
                      enquiry in one click
                    </p>
                  </div>

                  {/* product cards grid */}
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {/* floating product card */}
                    <motion.div
                      animate={floatAnimate}
                      transition={floatTransition}
                      className="col-span-1 overflow-hidden rounded-lg border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800"
                    >
                      <div className="h-14 bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/40 dark:to-amber-800/40" />
                      <div className="p-1.5">
                        <p className="truncate text-[8px] font-semibold text-neutral-700 dark:text-neutral-200">
                          Hitachi Ma...
                        </p>
                        <p className="text-[7px] text-neutral-400">Composite</p>
                        <p className="text-[7px] text-neutral-400">📍 Malaysia</p>
                      </div>
                    </motion.div>

                    {/* stats card */}
                    <motion.div
                      animate={floatAnimate}
                      transition={{ ...floatTransition, delay: 0.4 }}
                      className="col-span-2 rounded-lg border border-neutral-200 bg-white p-3 dark:border-neutral-700 dark:bg-neutral-800"
                    >
                      <p className="text-[9px] text-neutral-400">Monthly Revenue</p>
                      <div className="mt-1 flex items-end gap-2">
                        <span className="text-lg font-bold text-neutral-900 dark:text-white">
                          $82.5k
                        </span>
                        <span className="mb-0.5 text-[8px] font-medium text-emerald-500">
                          +12.4%
                        </span>
                      </div>
                      <div className="mt-2 flex items-end gap-0.5">
                        {[40, 60, 45, 70, 55, 80, 65].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-sm bg-amber-400/70"
                            style={{ height: `${h * 0.3}px` }}
                          />
                        ))}
                      </div>
                    </motion.div>

                    {/* add new card */}
                    <div className="col-span-1 flex flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-neutral-200 bg-neutral-50/50 py-3 dark:border-neutral-700 dark:bg-neutral-800/50">
                      <div className="flex size-8 items-center justify-center rounded-full bg-neutral-900 text-white">
                        <Plus className="size-4" />
                      </div>
                      <p className="text-[8px] text-neutral-400">Add listing</p>
                    </div>

                    {/* AI badge card */}
                    <motion.div
                      animate={floatAnimate}
                      transition={{ ...floatTransition, delay: 0.8 }}
                      className="col-span-2 flex items-center gap-2 rounded-lg border border-violet-200 bg-violet-50 p-3 dark:border-violet-800/50 dark:bg-violet-900/20"
                    >
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-violet-500 text-white">
                        <Bot className="size-4" />
                      </div>
                      <div>
                        <p className="text-[9px] font-semibold text-violet-700 dark:text-violet-300">
                          AI Match Found
                        </p>
                        <p className="text-[8px] text-violet-500 dark:text-violet-400">
                          3 buyers interested in your listing
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  {/* bottom action card */}
                  <motion.div
                    animate={floatAnimate}
                    transition={{ ...floatTransition, delay: 1.2 }}
                    className="mt-3 flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 dark:border-amber-800/40 dark:bg-amber-900/20"
                  >
                    <div>
                      <p className="text-[9px] font-semibold text-amber-800 dark:text-amber-300">
                        New Quote Request
                      </p>
                      <p className="text-[8px] text-amber-600 dark:text-amber-400">
                        Excavator · 5-day rental · Singapore
                      </p>
                    </div>
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white">
                      <ArrowRight className="size-3" />
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}