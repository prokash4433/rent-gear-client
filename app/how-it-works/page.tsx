import type { Metadata } from "next"

import HowItWorks from "@/components/shared/ItWorks"

export const metadata: Metadata = {
  title: "How It Works | Rent Gear",
  description:
    "Search, book, pay and enjoy — see how renting equipment works on Rent Gear in a few simple steps.",
}

/** Same page as `/ItWorks` — the footer links to this address. */
export default function HowItWorksPage() {
  return <HowItWorks />
}
