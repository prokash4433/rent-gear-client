"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Bell,
  Check,
  CheckCircle2,
  Clock,
  DollarSign,
  Moon,
  Package,
  Search,
  Sun,
  UserCheck,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { useSession } from "@/lib/auth-client"
import { UserAvatar } from "./User-Avatar"
import type { DashboardNotification, NotificationIcon } from "@/lib/types"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative flex size-9 items-center justify-center rounded-lg border border-border bg-muted/40 text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      <Sun className="size-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute size-4 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
    </button>
  )
}

/** The glyph each notification kind uses in the dropdown. */
const NOTIFICATION_ICONS: Record<NotificationIcon, LucideIcon> = {
  clock: Clock,
  check: CheckCircle2,
  user: UserCheck,
  dollar: DollarSign,
  package: Package,
}

/**
 * localStorage bucket holding when this user last cleared the bell, so
 * the unread dot survives reloads and stays per-account on a shared
 * browser. Keyed by email — a different user on the same machine starts
 * fresh.
 */
function readAtStorageKey(email: string) {
  return `rg-notifications-read:${email}`
}

type DashboardTopbarProps = {
  /** Live rows built on the server from this user's real activity. */
  notifications: DashboardNotification[]
  /** The signed-in user's role, straight from the server session. */
  role: string
}

export function DashboardTopbar({ notifications, role }: DashboardTopbarProps) {
  const { data: session } = useSession()
  const [query, setQuery] = useState("")
  // null until the effect below has read localStorage (SSR can't) — the
  // dot therefore only lights up once the real read state is known.
  const [readAt, setReadAt] = useState<number | null>(null)

  const email = session?.user?.email ?? ""

  // Restore this user's "last read" mark; nothing stored yet = nothing read.
  useEffect(() => {
    if (!email) return
    try {
      const stored = localStorage.getItem(readAtStorageKey(email))
      setReadAt(stored ? Number(stored) || 0 : 0)
    } catch {
      setReadAt(0)
    }
  }, [email])

  const unreadCount = readAt === null
    ? 0
    : notifications.filter((item) => item.createdAt > readAt).length
  const hasUnread = unreadCount > 0

  // Persist the cleared mark so the dot stays gone across reloads.
  function markAllRead() {
    const now = Date.now()
    setReadAt(now)
    if (!email) return
    try {
      localStorage.setItem(readAtStorageKey(email), String(now))
    } catch {
      /* private mode — the dot just comes back next visit */
    }
  }

  // Each role keeps its own profile page; customers land on Profile Settings.
  const profileHref =
    role === "admin"
      ? "/dashboard/admin/profile"
      : role === "owner"
        ? "/dashboard/owner/profile"
        : "/dashboard/customer/profile-setting"

  // Where "view all" leads for the signed-in role.
  const viewAllHref =
    role === "admin"
      ? "/dashboard/admin/all-equipments"
      : role === "owner"
        ? "/dashboard/owner/my-rentals"
        : "/dashboard/customer/my-booking"
  const viewAllLabel =
    role === "admin"
      ? "View Pending Review Queue →"
      : role === "owner"
        ? "View My Rentals →"
        : "View My Bookings →"

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur-sm sm:px-6">
      {/* Equipment Search Input */}
      <form action="/browse-equipments" className="relative w-full max-w-sm" role="search">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          name="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search equipment..."
          className="h-9 w-full rounded-lg border border-input bg-muted/30 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 dark:bg-muted/20"
        />
      </form>

      <div className="ml-auto flex items-center gap-2 sm:gap-3 cursor-pointer">
        {/* <Link
          href="/dashboard/customer/my-booking"
          className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:block"
        >
          My Bookings
        </Link> */}

        {/* Theme Mode Switcher */}
        <ThemeToggle />

        {/* Bell: live notifications rendered from the server-built list */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button
                type="button"
                aria-label="Notifications"
                className="relative flex size-9 items-center justify-center rounded-lg border border-border bg-muted/30 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <Bell className="size-4" />
                {hasUnread && (
                  <span className="absolute right-2 top-2 size-2 rounded-full bg-brand ring-2 ring-background" />
                )}
              </button>
            }
          />
          <DropdownMenuContent align="end" className="w-80 p-2 sm:w-96">
            <div className="flex items-center justify-between px-2 py-1.5">
              <span className="text-sm font-bold text-foreground">Notifications</span>
              {hasUnread && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="flex items-center gap-1 text-[11px] font-semibold text-brand-hover hover:underline"
                >
                  <Check className="size-3" />
                  Mark all as read
                </button>
              )}
            </div>
            <DropdownMenuSeparator />

            <div className="flex flex-col gap-1 py-1">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center gap-1.5 px-3 py-8 text-center">
                  <span className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <Bell className="size-5" />
                  </span>
                  <p className="text-sm font-semibold text-foreground">
                    You&apos;re all caught up
                  </p>
                  <p className="text-xs text-muted-foreground">
                    New activity on your account shows up here.
                  </p>
                </div>
              ) : (
                notifications.map((n) => {
                  const Icon = NOTIFICATION_ICONS[n.icon] ?? Bell
                  return (
                    <DropdownMenuItem
                      key={n.id}
                      render={<Link href={n.href} onClick={markAllRead} />}
                      className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-muted/60"
                    >
                      <span className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg ${n.color}`}>
                        <Icon className="size-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-foreground">{n.title}</p>
                        <p className="line-clamp-2 text-[11px] text-muted-foreground">{n.desc}</p>
                        <span className="mt-1 block text-[10px] text-muted-foreground/70">{n.time}</span>
                      </div>
                    </DropdownMenuItem>
                  )
                })
              )}
            </div>

            <DropdownMenuSeparator />
            <div className="p-1 text-center">
              <Link
                href={viewAllHref}
                className="text-xs font-semibold text-brand-hover hover:underline"
              >
                {viewAllLabel}
              </Link>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Avatar linking to the signed-in user's profile */}
        <Link href={profileHref} title="Profile Settings">
          <UserAvatar
            src={session?.user?.image}
            name={session?.user?.name}
            className="size-9 ring-1 ring-border transition-transform hover:scale-105"
          />
        </Link>
      </div>
    </header>
  )
}