// lib/data/notifications.ts
// Builds the topbar bell's list from live data — bookings, listings and
// sign-ups that actually exist, scoped to the signed-in role. Not a
// "use server" file (server actions would expose every export as a public
// endpoint), so only server components may call it.

import { db } from "@/lib/db"
import { getMyBookings } from "@/lib/data/customer"
import { getOwnerEquipments, getOwnerRentals } from "@/lib/data/owner"
import type { DashboardNotification } from "@/lib/types"

const equipmentsCollection = db.collection("equipments")
const bookingsCollection = db.collection("bookings")
const usersCollection = db.collection("user")

/**
 * Event-style notifications (new booking, new sign-up) stop showing once
 * they are older than this — a stale "New Owner Registered" from months
 * ago is noise, not news. State-style ones (pending requests, earnings)
 * ignore the window: they describe what still needs attention.
 */
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000

const COLORS = {
  amber: "text-amber-500 bg-amber-500/10",
  emerald: "text-emerald-500 bg-emerald-500/10",
  purple: "text-purple-500 bg-purple-500/10",
  brand: "text-brand bg-brand/10",
}

/* ---------- Shared helpers ---------- */

/** "just now" | "15m ago" | "3h ago" | "2d ago" | "Nov 4". */
function timeAgo(ms: number): string {
  const diff = Math.max(0, Date.now() - ms)
  const minutes = Math.floor(diff / 60_000)
  if (minutes < 1) return "just now"
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  return new Date(ms).toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

/** Within the MAX_AGE window? */
function isFresh(ms: number): boolean {
  return ms > Date.now() - MAX_AGE_MS
}

/**
 * `createdAt` may be a Date, an ISO string or missing. Older equipment
 * documents only carry an id — a hex ObjectId embeds its creation time in
 * the first four bytes, so that still works as a fallback.
 */
function createdAtMs(value: unknown, fallbackId?: unknown): number {
  if (value instanceof Date) return value.getTime()
  if (typeof value === "string" && value) {
    const parsed = Date.parse(value)
    if (!Number.isNaN(parsed)) return parsed
  }
  if (typeof value === "number") return value
  if (fallbackId && typeof fallbackId === "object" && "getTimestamp" in fallbackId) {
    try {
      return (fallbackId as { getTimestamp: () => Date }).getTimestamp().getTime()
    } catch {
      /* not an ObjectId */
    }
  }
  if (typeof fallbackId === "string" && /^[a-f0-9]{24}$/i.test(fallbackId)) {
    return parseInt(fallbackId.slice(0, 8), 16) * 1000
  }
  return Date.now()
}

/** "৳1,000" — grouped digits for the money figures in titles/descriptions. */
function money(amount: number): string {
  return `৳${amount.toLocaleString("en-US")}`
}

/** Who rented it, regardless of which booking shape stored the name. */
function renterLabel(doc: Record<string, unknown>): string {
  const name = typeof doc.userName === "string" && doc.userName ? doc.userName : ""
  if (name) return name
  const email = typeof doc.userEmail === "string" ? doc.userEmail : ""
  return email ? email.split("@")[0] : "a customer"
}

/** A booking that still needs someone to act on it. */
function isPendingBooking(doc: { status?: string; paymentStatus?: string }): boolean {
  return (
    doc.status === "pending" ||
    doc.status === "unpaid" ||
    doc.paymentStatus === "unpaid"
  )
}

/* ---------- Admin ---------- */

async function buildAdmin(): Promise<DashboardNotification[]> {
  const [pendingCount, latestPending, latestBooking, latestUser, revenueAgg] =
    await Promise.all([
      equipmentsCollection.countDocuments({ status: "pending" }),
      equipmentsCollection
        .find({ status: "pending" })
        .sort({ _id: -1 })
        .limit(1)
        .project({ name: 1 })
        .toArray(),
      bookingsCollection.find({}).sort({ createdAt: -1 }).limit(1).toArray(),
      usersCollection
        .find({})
        .sort({ createdAt: -1 })
        .limit(1)
        .project({ email: 1, role: 1, createdAt: 1 })
        .toArray(),
      bookingsCollection
        .aggregate([
          { $match: { paymentStatus: "paid" } },
          {
            $group: {
              _id: null,
              total: { $sum: "$totalAmount" },
              n: { $sum: 1 },
              lastAt: { $max: "$createdAt" },
            },
          },
        ])
        .toArray(),
    ])

  const items: DashboardNotification[] = []

  if (pendingCount > 0) {
    const latest = latestPending[0]
    const name = latest?.name ? String(latest.name) : ""
    items.push({
      id: "admin-pending-equipment",
      title: `${pendingCount} Equipment${pendingCount === 1 ? "" : "s"} Pending Review`,
      desc: name
        ? `${name} is waiting for verification.`
        : "New machinery submissions require admin verification.",
      time: timeAgo(latest?._id ? createdAtMs(undefined, latest._id) : Date.now()),
      createdAt: latest?._id ? createdAtMs(undefined, latest._id) : Date.now(),
      icon: "clock",
      color: COLORS.amber,
      href: "/dashboard/admin/all-equipments",
    })
  }

  const booking = latestBooking[0]
  if (booking) {
    const createdAt = createdAtMs(booking.createdAt, booking._id)
    if (isFresh(createdAt)) {
      const paid = booking.paymentStatus === "paid" || booking.status === "confirmed"
      items.push({
        id: `admin-booking-${booking._id}`,
        title: paid
          ? `New Booking Confirmed (${money(Number(booking.totalAmount ?? 0))})`
          : "New Booking Received",
        desc: paid
          ? `${booking.equipmentName ?? "Equipment"} rented by ${renterLabel(booking as Record<string, unknown>)}.`
          : `${booking.equipmentName ?? "Equipment"} — payment pending.`,
        time: timeAgo(createdAt),
        createdAt,
        icon: paid ? "check" : "clock",
        color: paid ? COLORS.emerald : COLORS.amber,
        href: "/dashboard/admin/all-rentals",
      })
    }
  }

  const user = latestUser[0]
  if (user) {
    const createdAt = createdAtMs(user.createdAt)
    if (isFresh(createdAt)) {
      const userRole = String(user.role ?? "customer")
      const label =
        userRole === "owner" ? "Owner" : userRole === "admin" ? "Admin" : "Customer"
      items.push({
        id: `admin-signup-${user.email}`,
        title: `New ${label} Registered`,
        desc: `${user.email} registered as Equipment ${label}.`,
        time: timeAgo(createdAt),
        createdAt,
        icon: "user",
        color: COLORS.purple,
        href: "/dashboard/admin/all-users",
      })
    }
  }

  const revenue = revenueAgg[0]
  if (revenue && Number(revenue.total) > 0) {
    const total = Number(revenue.total)
    const count = Number(revenue.n ?? 0)
    const createdAt = revenue.lastAt ? createdAtMs(revenue.lastAt) : 0
    items.push({
      id: "admin-revenue",
      title: "Platform Revenue",
      desc: `${money(total)} earned from ${count} paid booking${count === 1 ? "" : "s"}.`,
      time: createdAt ? timeAgo(createdAt) : "to date",
      createdAt,
      icon: "dollar",
      color: COLORS.brand,
      href: "/dashboard/admin/analytics",
    })
  }

  return items
}

/* ---------- Owner ---------- */

async function buildOwner(ownerEmail: string): Promise<DashboardNotification[]> {
  // Same helpers the owner pages use, so the bell never disagrees with
  // My Equipment / My Rentals (they also match legacy bookings that were
  // stored without an ownerEmail).
  const [equipment, rentals] = await Promise.all([
    getOwnerEquipments(ownerEmail),
    getOwnerRentals(ownerEmail),
  ])

  const items: DashboardNotification[] = []

  const pendingRequests = rentals.filter(isPendingBooking)
  if (pendingRequests.length > 0) {
    const latest = pendingRequests[0]
    const createdAt = createdAtMs(latest.createdAt)
    items.push({
      id: "owner-pending-bookings",
      title: `${pendingRequests.length} Booking Request${pendingRequests.length === 1 ? "" : "s"} Pending`,
      desc: `${latest.equipmentName} from ${latest.renterName}.`,
      time: timeAgo(createdAt),
      createdAt,
      icon: "clock",
      color: COLORS.amber,
      href: "/dashboard/owner/my-rentals",
    })
  }

  const pendingListings = equipment.filter((item) => item.status === "pending")
  if (pendingListings.length > 0) {
    const latest = pendingListings[0]
    const createdAt = createdAtMs(undefined, latest.id)
    items.push({
      id: "owner-pending-listings",
      title: `${pendingListings.length} Listing${pendingListings.length === 1 ? "" : "s"} Pending Review`,
      desc: `${latest.name} is waiting for admin approval.`,
      time: timeAgo(createdAt),
      createdAt,
      icon: "package",
      color: COLORS.purple,
      href: "/dashboard/owner/my-equipment",
    })
  }

  const confirmed = rentals.find(
    (booking) => booking.status === "confirmed" || booking.status === "completed"
  )
  if (confirmed && isFresh(createdAtMs(confirmed.createdAt))) {
    const createdAt = createdAtMs(confirmed.createdAt)
    items.push({
      id: `owner-confirmed-${confirmed.id}`,
      title: `Booking Confirmed (${money(confirmed.totalAmount)})`,
      desc: `${confirmed.equipmentName} · ${confirmed.renterName}.`,
      time: timeAgo(createdAt),
      createdAt,
      icon: "check",
      color: COLORS.emerald,
      href: "/dashboard/owner/my-rentals",
    })
  }

  const paid = rentals.filter((booking) => booking.paymentStatus === "paid")
  const earnings = paid.reduce((sum, booking) => sum + booking.totalAmount, 0)
  if (earnings > 0) {
    const createdAt = paid[0] ? createdAtMs(paid[0].createdAt) : 0
    items.push({
      id: "owner-earnings",
      title: "Total Earnings",
      desc: `${money(earnings)} from ${paid.length} paid booking${paid.length === 1 ? "" : "s"}.`,
      time: createdAt ? timeAgo(createdAt) : "to date",
      createdAt,
      icon: "dollar",
      color: COLORS.brand,
      href: "/dashboard/owner/analytics",
    })
  }

  return items
}

/* ---------- Customer ---------- */

async function buildCustomer(userEmail: string): Promise<DashboardNotification[]> {
  const bookings = await getMyBookings(userEmail)
  const items: DashboardNotification[] = []

  // Oldest-first attention item: an unpaid booking the customer still has
  // to finish. State-based, so it never goes stale — it is still owed.
  const unpaid = bookings.find(isPendingBooking)
  if (unpaid) {
    const createdAt = createdAtMs(unpaid.createdAt)
    items.push({
      id: `customer-unpaid-${unpaid.id}`,
      title: "Payment Pending",
      desc: `${unpaid.equipmentName} — confirm checkout to lock in your dates.`,
      time: timeAgo(createdAt),
      createdAt,
      icon: "clock",
      color: COLORS.amber,
      href: "/dashboard/customer/my-booking",
    })
  }

  const confirmed = bookings.find((booking) => booking.status === "confirmed")
  if (confirmed && isFresh(createdAtMs(confirmed.createdAt))) {
    const createdAt = createdAtMs(confirmed.createdAt)
    items.push({
      id: `customer-confirmed-${confirmed.id}`,
      title: `Booking Confirmed (${money(confirmed.totalAmount)})`,
      desc: `${confirmed.equipmentName} · ${confirmed.startDate} – ${confirmed.endDate}.`,
      time: timeAgo(createdAt),
      createdAt,
      icon: "check",
      color: COLORS.emerald,
      href: "/dashboard/customer/my-booking",
    })
  }

  const completed = bookings.find((booking) => booking.status === "completed")
  if (completed && isFresh(createdAtMs(completed.createdAt))) {
    const createdAt = createdAtMs(completed.createdAt)
    items.push({
      id: `customer-completed-${completed.id}`,
      title: "Rental Completed",
      desc: `${completed.equipmentName} — thanks for renting!`,
      time: timeAgo(createdAt),
      createdAt,
      icon: "check",
      color: COLORS.brand,
      href: "/dashboard/customer/my-booking",
    })
  }

  return items
}

/* ---------- Entry point ---------- */

/**
 * The dashboard bell's list for one signed-in user: newest first, capped
 * at what the dropdown comfortably shows. Never throws — a bell problem
 * must not take a dashboard down, so failures read as "no notifications".
 */
export async function getDashboardNotifications(
  role: unknown,
  email: string
): Promise<DashboardNotification[]> {
  if (!email) return []

  try {
    const items =
      role === "admin"
        ? await buildAdmin()
        : role === "owner"
          ? await buildOwner(email)
          : await buildCustomer(email)

    return items.sort((a, b) => b.createdAt - a.createdAt).slice(0, 4)
  } catch (error) {
    console.error("Failed to build dashboard notifications:", error)
    return []
  }
}
