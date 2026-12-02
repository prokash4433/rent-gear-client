"use client"

import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  LayoutGrid,
  MapPin,
  Package,
} from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import type {
  BannerTab,
  CategoryOption,
  LocationOption,
  SearchBarProps,
  SearchFieldProps,
} from "@/lib/types"

const ALL_EQUIPMENT_HREF = "/all-equipments"

const categories: CategoryOption[] = [
  { value: "agriculture", label: "Agriculture Equipment" },
  { value: "cleaning", label: "Cleaning Equipment" },
  { value: "construction", label: "Construction Equipment" },
  { value: "electronics", label: "Electronics" },
  { value: "events", label: "Event Equipment" },
  { value: "photography", label: "Photography Equipment" },
  { value: "vehicles", label: "Vehicles & Transportation" },
]

/** Bangladesh is the only supported location. */
const locations: LocationOption[] = [{ value: "bd", label: "Bangladesh" }]

/** Small circular Bangladesh flag shown inside the Location field. */
function BangladeshFlag() {
  return (
    <span
      aria-hidden="true"
      className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#006a4e]"
    >
      <span className="size-2.5 rounded-full bg-[#f42a41]" />
    </span>
  )
}

function Field({ icon: Icon, label, children }: SearchFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="flex items-center gap-1.5 text-xs font-semibold text-neutral-900">
        <Icon className="size-3.5" />
        {label}
      </span>
      {children}
    </div>
  )
}

function SearchBar({ cta }: SearchBarProps) {
  return (
    // Glass card: no shadow, no glow. Transparent with a light blur so the
    // equipment image shows through from behind.
    <div
      className="
        relative animate-in rounded-2xl p-4 text-neutral-900
        bg-white/15 backdrop-blur-[3px] [color-scheme:light]
        ring-1 ring-white/50
        shadow-none
        transition-all duration-500 ease-out
        zoom-in-95 fade-in slide-in-from-bottom-6 [animation-duration:700ms]
        hover:-translate-y-1 hover:bg-white/25 hover:ring-white/80
        motion-reduce:animate-none sm:p-5
      "
    >
      <div
        className="
          grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end lg:gap-3
          [&>*]:animate-in [&>*]:fade-in [&>*]:slide-in-from-bottom-3
          [&>*]:fill-mode-backwards [&>*]:[animation-duration:600ms]
          [&>*:nth-child(1)]:[animation-delay:150ms]
          [&>*:nth-child(2)]:[animation-delay:250ms]
          [&>*:nth-child(3)]:[animation-delay:350ms]
          [&>*:nth-child(4)]:[animation-delay:450ms]
          [&>*:nth-child(5)]:[animation-delay:550ms]
          motion-reduce:[&>*]:animate-none
        "
      >
        <Field icon={LayoutGrid} label="Category">
          <Select>
            <SelectTrigger className="h-11 w-full border-white/60 bg-white/75 backdrop-blur-sm transition-all duration-300 hover:bg-white/90 data-placeholder:text-neutral-600 data-[size=default]:h-11 dark:bg-white/75 [&_svg]:text-neutral-600">
              <SelectValue placeholder="Search ..." />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field icon={MapPin} label="Location">
          <Select items={locations} defaultValue="bd">
            <SelectTrigger className="h-11 w-full border-white/60 bg-white/75 backdrop-blur-sm transition-all duration-300 hover:bg-white/90 data-placeholder:text-neutral-600 data-[size=default]:h-11 dark:bg-white/75 [&_svg]:text-neutral-600">
              <span className="flex items-center gap-1.5">
                <BangladeshFlag />
                <SelectValue placeholder="Select Location" />
              </span>
            </SelectTrigger>
            <SelectContent>
              {locations.map((location) => (
                <SelectItem key={location.value} value={location.value}>
                  <span className="flex items-center gap-1.5">
                    <BangladeshFlag />
                    {location.label}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field icon={CalendarDays} label="Start Date">
          <Input
            type="date"
            className="h-11 border-white/60 bg-white/75 backdrop-blur-sm transition-all duration-300 hover:bg-white/90 focus:bg-white dark:bg-white/75"
          />
        </Field>

        <Field icon={CalendarDays} label="End Date">
          <Input
            type="date"
            className="h-11 border-white/60 bg-white/75 backdrop-blur-sm transition-all duration-300 hover:bg-white/90 focus:bg-white dark:bg-white/75"
          />
        </Field>

        {/* Yellow button: a real link to the all-equipment page. */}
        <Link
          href={ALL_EQUIPMENT_HREF}
          className={cn(
            buttonVariants(),
            "h-11 w-full gap-2 bg-brand text-neutral-900 duration-300 ease-out hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-lg hover:shadow-amber-400/50 active:scale-95 sm:col-span-2 lg:col-span-1"
          )}
        >
          {cta}
          <ArrowRight className="size-4 transition-transform duration-300 ease-out group-hover/button:translate-x-1" />
        </Link>
      </div>
    </div>
  )
}

// BUY tab removed
const tabs: BannerTab[] = [
  { value: "rent", label: "Rent", icon: LayoutGrid, cta: "Let's Rent" },
  {
    value: "parts",
    label: "Parts & Accessories",
    shortLabel: "Parts",
    icon: Package,
    cta: "Search Parts",
  },
]

export function Banner() {
  return (
    <section className="bg-brand">
      <div className="mx-auto w-full max-w-6xl px-4 pt-8 pb-14 text-center sm:px-6 sm:pt-12 sm:pb-20">
        <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl">
          Powering Your Equipment Journey
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-neutral-800 sm:text-base">
          The largest AI-powered equipment marketplace in the region. Discover,
          rent, and buy equipment, tools, and spare parts from trusted suppliers
          across Southeast Asia — all in just a few clicks.
        </p>

        <div className="relative mt-8 w-full sm:mt-10">
          <Image
            src="/images/rent-gear.png"
            alt="A selection of rental equipment: excavator, generator, camera, power tools and more"
            width={1024}
            height={572}
            loading="eager"
            className="h-auto w-full"
          />

          {/* lg+: card floats over the image, pushed down with mt-40. */}
          <div className="mt-6 lg:absolute lg:inset-x-0 lg:top-[22%] lg:mt-40">
            <Tabs defaultValue="rent" className="gap-0">
              {/* Tab bar uses the exact same glass style as the card. */}
              <TabsList className="animate-in gap-1 self-start rounded-xl bg-white/15 p-1 ring-1 ring-white/50 backdrop-blur-[3px] shadow-none duration-500 ease-out [animation-delay:100ms] fade-in slide-in-from-bottom-4 group-data-horizontal/tabs:h-10 motion-reduce:animate-none dark:bg-white/15">
                {tabs.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="gap-1.5 rounded-lg px-2 text-[11px] font-semibold tracking-wide text-neutral-900/80 uppercase transition-all duration-300 ease-out hover:bg-white/30 hover:text-neutral-900 sm:px-3 sm:text-xs data-active:bg-white data-active:text-neutral-900 data-active:shadow-sm dark:text-neutral-900/80 dark:data-active:bg-white dark:data-active:text-neutral-900"
                  >
                    <tab.icon className="size-4" />
                    <span className="sm:hidden">
                      {tab.shortLabel ?? tab.label}
                    </span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {tabs.map((tab) => (
                <TabsContent
                  key={tab.value}
                  value={tab.value}
                  className="pt-3 sm:pt-4"
                >
                  <SearchBar cta={tab.cta} />
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  )
}