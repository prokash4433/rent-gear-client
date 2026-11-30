import type { Metadata } from "next"

import HowItWorksPage from "@/components/shared/ItWorks"

export const metadata: Metadata = {
  title: "How It Works | Rent Gear",
  description:
    "Search, book, pay and enjoy — see how renting equipment works on Rent Gear in a few simple steps.",
}

export default function ItWorksPage() {
  return <HowItWorksPage />
}
