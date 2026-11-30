import type { Metadata } from "next"

import Contact from "@/components/shared/Contact"

export const metadata: Metadata = {
  title: "Contact Us | Rent Gear",
  description:
    "Questions about renting or listing equipment? Get in touch with the Rent Gear team by email, phone or the contact form.",
}

export default function ContactPage() {
  return <Contact />
}
