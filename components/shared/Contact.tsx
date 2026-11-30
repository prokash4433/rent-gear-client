 
"use client"

import { useRef, useState } from "react"
import {
          AnimatePresence,
          motion,
          useInView,
          useReducedMotion,
          type Variants,
} from "framer-motion"
import {
          ArrowUpRight,
          CheckCircle2,
          ChevronDown,
          Clock,
          LifeBuoy,
          Loader2,
          Mail,
          MapPin,
          MessageCircle,
          Package,
          Phone,
          Send,
          Store,
          Users,
} from "lucide-react"

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                    */
/* ------------------------------------------------------------------ */

const easeOut = [0.22, 1, 0.36, 1] as [number, number, number, number]

const fadeUp: Variants = {
          hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
          visible: (i: number) => ({
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: { delay: 0.1 + i * 0.1, duration: 0.7, ease: easeOut },
          }),
}

const lineReveal: Variants = {
          hidden: { y: "110%" },
          visible: (i: number) => ({
                    y: "0%",
                    transition: { delay: 0.1 + i * 0.12, duration: 0.8, ease: easeOut },
          }),
}

/* ------------------------------------------------------------------ */
/*  Data                                                                 */
/* ------------------------------------------------------------------ */

const contactCards = [
          {
                    icon: Mail,
                    title: "Email us",
                    value: "support@rentgear.com",
                    hint: "We reply within 24 hours",
                    href: "mailto:support@rentgear.com",
                    color: "text-amber-600 dark:text-amber-300",
                    bg: "bg-amber-400/15",
          },
          {
                    icon: Phone,
                    title: "Call us",
                    value: "+60 3-1234 5678",
                    hint: "Mon – Fri, 9am – 6pm",
                    href: "tel:+60312345678",
                    color: "text-emerald-600 dark:text-emerald-300",
                    bg: "bg-emerald-400/15",
          },
          {
                    icon: MapPin,
                    title: "Visit us",
                    value: "Kuala Lumpur, Malaysia",
                    hint: "Jalan Sultan Ismail, 50250",
                    href: "#",
                    color: "text-sky-600 dark:text-sky-300",
                    bg: "bg-sky-400/15",
          },
          {
                    icon: Clock,
                    title: "Working hours",
                    value: "9:00 am – 6:00 pm",
                    hint: "Monday to Friday (GMT+8)",
                    href: "#",
                    color: "text-violet-600 dark:text-violet-300",
                    bg: "bg-violet-400/15",
          },
]

const topics = [
          { id: "rent", label: "Rent equipment", icon: Package },
          { id: "list", label: "List my equipment", icon: Store },
          { id: "support", label: "Support", icon: LifeBuoy },
          { id: "partner", label: "Partnership", icon: Users },
]

const faqs = [
          {
                    q: "How fast will I get a quote?",
                    a: "Most suppliers respond within a few hours. Our AI matching sends your enquiry to the best verified suppliers straight away, so you rarely wait more than a day.",
          },
          {
                    q: "Is it free to list my equipment?",
                    a: "Yes. Creating your store and listing equipment is free. You only pay a small service fee when a rental is confirmed through Rent Gear.",
          },
          {
                    q: "Are payments secure?",
                    a: "Every payment goes through our secure checkout, and funds are released to the supplier only after the rental is confirmed.",
          },
          {
                    q: "Can I rent equipment in another country?",
                    a: "Yes. You can browse suppliers across the region, filter by location, and send a quote-ready enquiry in one click.",
          },
]

/* ------------------------------------------------------------------ */
/*  Small pieces                                                         */
/* ------------------------------------------------------------------ */

const inputClass =
          "w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-500 outline-none transition-all duration-300 hover:border-black/20 focus:border-amber-500/60 focus:bg-white focus:ring-4 focus:ring-amber-400/20 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:hover:border-white/20 dark:focus:border-amber-400/60 dark:focus:bg-white/[0.07] dark:focus:ring-amber-400/10"

function Field({
          label,
          htmlFor,
          children,
}: {
          label: string
          htmlFor: string
          children: React.ReactNode
}) {
          return (
                    <div>
                              <label
                                        htmlFor={htmlFor}
                                        className="mb-1.5 block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                              >
                                        {label}
                              </label>
                              {children}
                    </div>
          )
}

function FaqItem({
          q,
          a,
          open,
          onToggle,
}: {
          q: string
          a: string
          open: boolean
          onToggle: () => void
}) {
          return (
                    <div
                              className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${open
                                                  ? "border-amber-400/50 dark:border-amber-400/30 bg-white/90 dark:bg-white/[0.07]"
                                                  : "border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] hover:border-black/20 dark:hover:border-white/20"
                                        }`}
                    >
                              <button
                                        type="button"
                                        onClick={onToggle}
                                        aria-expanded={open}
                                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-amber-500 dark:focus-visible:outline-amber-300"
                              >
                                        <span className="text-sm font-semibold text-neutral-900 dark:text-white sm:text-[15px]">{q}</span>
                                        <motion.span
                                                  animate={{ rotate: open ? 180 : 0 }}
                                                  transition={{ duration: 0.3, ease: easeOut }}
                                                  className="flex size-7 shrink-0 items-center justify-center rounded-full bg-black/5 dark:bg-white/10 text-amber-600 dark:text-amber-300"
                                        >
                                                  <ChevronDown className="size-4" />
                                        </motion.span>
                              </button>
                              <AnimatePresence initial={false}>
                                        {open && (
                                                  <motion.div
                                                            key="content"
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: "auto", opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            transition={{ duration: 0.35, ease: easeOut }}
                                                  >
                                                            <p className="px-5 pb-5 text-sm leading-relaxed text-neutral-700/90 dark:text-neutral-300/80">
                                                                      {a}
                                                            </p>
                                                  </motion.div>
                                        )}
                              </AnimatePresence>
                    </div>
          )
}

 
/*  COMPONENT */
 

const Contact = () => {
          const ref = useRef<HTMLElement>(null)
          const inView = useInView(ref, { once: true, margin: "-60px" })
          const reduce = useReducedMotion()
          const state = inView ? "visible" : "hidden"

          const [topic, setTopic] = useState("rent")
          const [openFaq, setOpenFaq] = useState<number | null>(0)
          const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle")
          const [form, setForm] = useState({
                    name: "",
                    email: "",
                    phone: "",
                    message: "",
          })

          const update =
                    (key: keyof typeof form) =>
                              (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                                        setForm((f) => ({ ...f, [key]: e.target.value }))

          const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
                    e.preventDefault()
                    if (status === "sending") return
                    setStatus("sending")

                    // TODO: replace with your real API call, e.g.
                    // await fetch("/api/contact", { method: "POST", body: JSON.stringify({ ...form, topic }) })
                    await new Promise((r) => setTimeout(r, 1300))

                    setStatus("sent")
          }

          const reset = () => {
                    setForm({ name: "", email: "", phone: "", message: "" })
                    setTopic("rent")
                    setStatus("idle")
          }

          return (
                    <section
                              ref={ref}
                              className="relative isolate overflow-hidden"
                              style={{
                                        background:
                                                  "var(--showcase-gradient)",
                              }}
                    >
                              {/* ── ambient background ── */}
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
                              <motion.div
                                        aria-hidden
                                        animate={reduce ? undefined : { x: [0, -40, 0], y: [0, 30, 0] }}
                                        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                                        className="pointer-events-none absolute -top-40 -right-32 -z-10 h-[420px] w-[420px] rounded-full bg-amber-500/10 blur-3xl"
                              />
                              <div
                                        aria-hidden
                                        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
                                        style={{
                                                  backgroundImage:
                                                            "linear-gradient(to right, var(--showcase-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--showcase-grid-line) 1px, transparent 1px)",
                                                  backgroundSize: "56px 56px",
                                                  maskImage:
                                                            "radial-gradient(ellipse 70% 50% at 50% 25%, #000 30%, transparent 100%)",
                                                  WebkitMaskImage:
                                                            "radial-gradient(ellipse 70% 50% at 50% 25%, #000 30%, transparent 100%)",
                                        }}
                              />

                              <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
                                        {/* ── heading ── */}
                                        <div className="mx-auto max-w-2xl text-center">
                                                  <motion.div
                                                            custom={0}
                                                            variants={fadeUp}
                                                            initial="hidden"
                                                            animate={state}
                                                            className="mx-auto inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300 backdrop-blur-md"
                                                  >
                                                            <span className="relative flex size-1.5">
                                                                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                                                      <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                                                            </span>
                                                            Our team is online
                                                  </motion.div>

                                                  <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-[3.6rem]">
                                                            <span className="block overflow-hidden pb-1">
                                                                      <motion.span
                                                                                custom={0}
                                                                                variants={lineReveal}
                                                                                initial="hidden"
                                                                                animate={state}
                                                                                className="block"
                                                                      >
                                                                                Got a question?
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
                                                                                Let&apos;s get you the right gear
                                                                      </motion.span>
                                                            </span>
                                                  </h1>

                                                  <motion.p
                                                            custom={2}
                                                            variants={fadeUp}
                                                            initial="hidden"
                                                            animate={state}
                                                            className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-neutral-700/90 dark:text-neutral-300/80 sm:text-base"
                                                  >
                                                            Renting equipment, listing your machines, or need help with an
                                                            order? Send us a message and a real person will get back to you.
                                                  </motion.p>
                                        </div>

                                        {/* ── main grid ── */}
                                        <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-5 lg:gap-10">
                                                  {/* ====== LEFT — contact info ====== */}
                                                  <div className="flex flex-col gap-4 lg:col-span-2">
                                                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                                                                      {contactCards.map((c, i) => (
                                                                                <motion.a
                                                                                          key={c.title}
                                                                                          href={c.href}
                                                                                          custom={i + 3}
                                                                                          variants={fadeUp}
                                                                                          initial="hidden"
                                                                                          animate={state}
                                                                                          whileHover={reduce ? undefined : { scale: 1.03, y: -4 }}
                                                                                          whileTap={{ scale: 0.98 }}
                                                                                          className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] p-4 backdrop-blur-md transition-colors duration-300 hover:border-amber-400/50 dark:hover:border-amber-400/30 hover:bg-white/90 dark:hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:focus-visible:outline-amber-300"
                                                                                >
                                                                                          <span
                                                                                                    aria-hidden
                                                                                                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-black/5 dark:via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
                                                                                          />
                                                                                          <div
                                                                                                    className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${c.bg} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}
                                                                                          >
                                                                                                    <c.icon className={`size-5 ${c.color}`} />
                                                                                          </div>
                                                                                          <div className="min-w-0 flex-1">
                                                                                                    <p className="text-xs text-neutral-600 dark:text-neutral-400">{c.title}</p>
                                                                                                    <p className="truncate text-sm font-semibold text-neutral-900 dark:text-white">
                                                                                                              {c.value}
                                                                                                    </p>
                                                                                                    <p className="truncate text-[11px] text-neutral-500">
                                                                                                              {c.hint}
                                                                                                    </p>
                                                                                          </div>
                                                                                          <ArrowUpRight className="size-4 shrink-0 text-neutral-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-600 dark:group-hover:text-amber-300" />
                                                                                </motion.a>
                                                                      ))}
                                                            </div>

                                                            {/* live chat card */}
                                                            <motion.div
                                                                      custom={7}
                                                                      variants={fadeUp}
                                                                      initial="hidden"
                                                                      animate={state}
                                                                      whileHover={reduce ? undefined : { scale: 1.03 }}
                                                                      className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5"
                                                            >
                                                                      <div className="flex items-center gap-3">
                                                                                <div className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-amber-400 text-neutral-900">
                                                                                          {!reduce && (
                                                                                                    <span className="absolute inset-0 animate-ping rounded-full bg-amber-400/40" />
                                                                                          )}
                                                                                          <MessageCircle className="relative size-5" />
                                                                                </div>
                                                                                <div>
                                                                                          <p className="text-sm font-semibold text-amber-900 dark:text-amber-100">
                                                                                                    Need an answer right now?
                                                                                          </p>
                                                                                          <p className="text-xs text-amber-700 dark:text-amber-300/80">
                                                                                                    Chat with our AI assistant, available 24/7.
                                                                                          </p>
                                                                                </div>
                                                                      </div>
                                                            </motion.div>
                                                  </div>

                                                  {/* ====== RIGHT — form ====== */}
                                                  <motion.div
                                                            custom={4}
                                                            variants={fadeUp}
                                                            initial="hidden"
                                                            animate={state}
                                                            className="relative lg:col-span-3"
                                                  >
                                                            <div
                                                                      aria-hidden
                                                                      className="absolute inset-6 -z-10 rounded-[2rem] bg-amber-500/15 blur-3xl"
                                                            />

                                                            {/* rotating light border */}
                                                            <div className="relative overflow-hidden rounded-3xl p-px shadow-2xl shadow-black/10 dark:shadow-black/60">
                                                                      {!reduce && (
                                                                                <motion.div
                                                                                          aria-hidden
                                                                                          animate={{ rotate: 360 }}
                                                                                          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
                                                                                          className="absolute -inset-full"
                                                                                          style={{
                                                                                                    background:
                                                                                                              "conic-gradient(from 0deg, transparent 0deg, transparent 280deg, rgba(251,191,36,0.9) 330deg, transparent 360deg)",
                                                                                          }}
                                                                                />
                                                                      )}
                                                                      <div className="absolute inset-0 rounded-3xl bg-black/5 dark:bg-white/10" />

                                                                      <div className="relative rounded-[23px] bg-white/95 dark:bg-neutral-950/90 p-6 backdrop-blur-xl sm:p-8">
                                                                                <AnimatePresence mode="wait">
                                                                                          {status === "sent" ? (
                                                                                                    /* ── success state ── */
                                                                                                    <motion.div
                                                                                                              key="sent"
                                                                                                              initial={{ opacity: 0, scale: 0.95 }}
                                                                                                              animate={{ opacity: 1, scale: 1 }}
                                                                                                              exit={{ opacity: 0 }}
                                                                                                              transition={{ duration: 0.4, ease: easeOut }}
                                                                                                              className="flex min-h-[420px] flex-col items-center justify-center text-center"
                                                                                                    >
                                                                                                              <motion.div
                                                                                                                        initial={{ scale: 0, rotate: -30 }}
                                                                                                                        animate={{ scale: 1, rotate: 0 }}
                                                                                                                        transition={{
                                                                                                                                  type: "spring",
                                                                                                                                  stiffness: 260,
                                                                                                                                  damping: 16,
                                                                                                                                  delay: 0.1,
                                                                                                                        }}
                                                                                                                        className="flex size-20 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-600 dark:text-emerald-300"
                                                                                                              >
                                                                                                                        <CheckCircle2 className="size-10" />
                                                                                                              </motion.div>
                                                                                                              <h2 className="mt-6 text-2xl font-bold text-neutral-900 dark:text-white">
                                                                                                                        Message sent!
                                                                                                              </h2>
                                                                                                              <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                                                                                                                        Thanks{form.name ? `, ${form.name.split(" ")[0]}` : ""}.
                                                                                                                        We&apos;ve received your message and will reply to{" "}
                                                                                                                        <span className="text-neutral-800 dark:text-neutral-200">
                                                                                                                                  {form.email || "your email"}
                                                                                                                        </span>{" "}
                                                                                                                        within 24 hours.
                                                                                                              </p>
                                                                                                              <motion.button
                                                                                                                        type="button"
                                                                                                                        onClick={reset}
                                                                                                                        whileHover={{ scale: 1.05 }}
                                                                                                                        whileTap={{ scale: 0.97 }}
                                                                                                                        className="mt-8 rounded-full border border-black/15 dark:border-white/15 bg-black/5 dark:bg-white/5 px-6 py-2.5 text-sm font-semibold text-neutral-900 dark:text-white transition-colors hover:border-amber-400/40 hover:bg-black/10 dark:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:focus-visible:outline-amber-300"
                                                                                                              >
                                                                                                                        Send another message
                                                                                                              </motion.button>
                                                                                                    </motion.div>
                                                                                          ) : (
                                                                                                    /* ── form ── */
                                                                                                    <motion.form
                                                                                                              key="form"
                                                                                                              onSubmit={handleSubmit}
                                                                                                              initial={{ opacity: 0 }}
                                                                                                              animate={{ opacity: 1 }}
                                                                                                              exit={{ opacity: 0, y: -10 }}
                                                                                                              transition={{ duration: 0.3 }}
                                                                                                              className="space-y-5"
                                                                                                    >
                                                                                                              <div>
                                                                                                                        <h2 className="text-xl font-bold text-neutral-900 dark:text-white sm:text-2xl">
                                                                                                                                  Send us a message
                                                                                                                        </h2>
                                                                                                                        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                                                                                                                                  Pick a topic and tell us how we can help.
                                                                                                                        </p>
                                                                                                              </div>

                                                                                                              {/* topic chips */}
                                                                                                              <div
                                                                                                                        role="radiogroup"
                                                                                                                        aria-label="Topic"
                                                                                                                        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                                                                                                              >
                                                                                                                        {topics.map((t) => {
                                                                                                                                  const active = topic === t.id
                                                                                                                                  return (
                                                                                                                                            <motion.button
                                                                                                                                                      key={t.id}
                                                                                                                                                      type="button"
                                                                                                                                                      role="radio"
                                                                                                                                                      aria-checked={active}
                                                                                                                                                      onClick={() => setTopic(t.id)}
                                                                                                                                                      whileHover={reduce ? undefined : { scale: 1.05 }}
                                                                                                                                                      whileTap={{ scale: 0.96 }}
                                                                                                                                                      className={`relative flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center text-[11px] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:focus-visible:outline-amber-300 ${active
                                                                                                                                                                          ? "border-amber-400/60 bg-amber-400/10 text-amber-700 dark:text-amber-200"
                                                                                                                                                                          : "border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] text-neutral-600 dark:text-neutral-400 hover:border-black/20 dark:hover:border-white/20 hover:text-neutral-900 dark:hover:text-neutral-200"
                                                                                                                                                                }`}
                                                                                                                                            >
                                                                                                                                                      <t.icon className="size-4" />
                                                                                                                                                      {t.label}
                                                                                                                                                      {active && (
                                                                                                                                                                <motion.span
                                                                                                                                                                          layoutId="topic-dot"
                                                                                                                                                                          className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-amber-400"
                                                                                                                                                                />
                                                                                                                                                      )}
                                                                                                                                            </motion.button>
                                                                                                                                  )
                                                                                                                        })}
                                                                                                              </div>

                                                                                                              <div className="grid gap-4 sm:grid-cols-2">
                                                                                                                        <Field label="Full name" htmlFor="name">
                                                                                                                                  <input
                                                                                                                                            id="name"
                                                                                                                                            required
                                                                                                                                            autoComplete="name"
                                                                                                                                            value={form.name}
                                                                                                                                            onChange={update("name")}
                                                                                                                                            placeholder="John Doe"
                                                                                                                                            className={inputClass}
                                                                                                                                  />
                                                                                                                        </Field>
                                                                                                                        <Field label="Email address" htmlFor="email">
                                                                                                                                  <input
                                                                                                                                            id="email"
                                                                                                                                            type="email"
                                                                                                                                            required
                                                                                                                                            autoComplete="email"
                                                                                                                                            value={form.email}
                                                                                                                                            onChange={update("email")}
                                                                                                                                            placeholder="you@company.com"
                                                                                                                                            className={inputClass}
                                                                                                                                  />
                                                                                                                        </Field>
                                                                                                              </div>

                                                                                                              <Field label="Phone (optional)" htmlFor="phone">
                                                                                                                        <input
                                                                                                                                  id="phone"
                                                                                                                                  type="tel"
                                                                                                                                  autoComplete="tel"
                                                                                                                                  value={form.phone}
                                                                                                                                  onChange={update("phone")}
                                                                                                                                  placeholder="+60 12 345 6789"
                                                                                                                                  className={inputClass}
                                                                                                                        />
                                                                                                              </Field>

                                                                                                              <Field label="Your message" htmlFor="message">
                                                                                                                        <textarea
                                                                                                                                  id="message"
                                                                                                                                  required
                                                                                                                                  rows={5}
                                                                                                                                  value={form.message}
                                                                                                                                  onChange={update("message")}
                                                                                                                                  placeholder="Tell us what equipment you need, for how long, and where…"
                                                                                                                                  className={`${inputClass} resize-none`}
                                                                                                                        />
                                                                                                              </Field>

                                                                                                              <motion.button
                                                                                                                        type="submit"
                                                                                                                        disabled={status === "sending"}
                                                                                                                        whileHover={reduce || status === "sending" ? undefined : { scale: 1.03 }}
                                                                                                                        whileTap={{ scale: 0.97 }}
                                                                                                                        className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-amber-400 px-7 py-3.5 text-sm font-semibold text-neutral-900 shadow-lg shadow-amber-500/25 transition-shadow hover:shadow-xl hover:shadow-amber-500/35 disabled:cursor-not-allowed disabled:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:focus-visible:outline-amber-300"
                                                                                                              >
                                                                                                                        <span
                                                                                                                                  aria-hidden
                                                                                                                                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-all duration-700 group-hover:left-[150%]"
                                                                                                                        />
                                                                                                                        {status === "sending" ? (
                                                                                                                                  <>
                                                                                                                                            <Loader2 className="relative size-4 animate-spin" />
                                                                                                                                            <span className="relative">Sending…</span>
                                                                                                                                  </>
                                                                                                                        ) : (
                                                                                                                                  <>
                                                                                                                                            <span className="relative">Send message</span>
                                                                                                                                            <Send className="relative size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                                                                                                                                  </>
                                                                                                                        )}
                                                                                                              </motion.button>

                                                                                                              <p className="text-center text-[11px] text-neutral-500">
                                                                                                                        By sending this form you agree to our privacy policy.
                                                                                                                        We never share your details.
                                                                                                              </p>
                                                                                                    </motion.form>
                                                                                          )}
                                                                                </AnimatePresence>
                                                                      </div>
                                                            </div>
                                                  </motion.div>
                                        </div>

                                        {/* ── FAQ ── */}
                                        <div className="mx-auto mt-20 max-w-3xl lg:mt-24">
                                                  <motion.h2
                                                            custom={8}
                                                            variants={fadeUp}
                                                            initial="hidden"
                                                            animate={state}
                                                            className="text-center text-2xl font-bold text-neutral-900 dark:text-white sm:text-3xl"
                                                  >
                                                            Quick answers
                                                  </motion.h2>
                                                  <motion.p
                                                            custom={9}
                                                            variants={fadeUp}
                                                            initial="hidden"
                                                            animate={state}
                                                            className="mt-2 text-center text-sm text-neutral-600 dark:text-neutral-400"
                                                  >
                                                            Something you might be wondering about before you reach out.
                                                  </motion.p>

                                                  <div className="mt-8 space-y-3">
                                                            {faqs.map((f, i) => (
                                                                      <motion.div
                                                                                key={f.q}
                                                                                custom={i + 10}
                                                                                variants={fadeUp}
                                                                                initial="hidden"
                                                                                animate={state}
                                                                                whileHover={reduce ? undefined : { scale: 1.015 }}
                                                                      >
                                                                                <FaqItem
                                                                                          q={f.q}
                                                                                          a={f.a}
                                                                                          open={openFaq === i}
                                                                                          onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                                                                                />
                                                                      </motion.div>
                                                            ))}
                                                  </div>
                                        </div>
                              </div>
                    </section>
          )
}

export default Contact