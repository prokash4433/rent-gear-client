import { db } from "@/lib/db"
import { MarqueeTrack } from "./MarqueeTrack"


/*  Data fetching — server-side, mirrors FeaturedEquipments pattern     */


const equipments = db.collection("equipments")

/** Only approved listings (or legacy docs with no status). */
const liveFilter = {
  $or: [{ status: "approved" }, { status: { $exists: false } }],
}

/**
 * Pull every valid image URL from the collection.
 * imageUrls is stored either as an array or as a newline-separated string.
 */
async function getEquipmentImageUrls(): Promise<string[]> {
  try {
    const docs = await equipments
      .find(liveFilter, { projection: { imageUrls: 1, _id: 0 } })
      .sort({ _id: -1 })
      .toArray()

    const urls: string[] = []

    for (const doc of docs) {
      const raw = doc.imageUrls as string[] | string | undefined
      if (Array.isArray(raw)) {
        for (const u of raw) {
          if (typeof u === "string" && /^https?:\/\//.test(u)) urls.push(u)
        }
      } else if (typeof raw === "string") {
        for (const u of raw.split(/\s+/)) {
          if (/^https?:\/\//.test(u)) urls.push(u)
        }
      }
    }

    return urls
  } catch (error) {
    console.error("MarqueeImageAnimation: failed to load images", error)
    return []
  }
}


/*  COMPONENT                                                            */


export default async function MarqueeImageAnimation() {
  const images = await getEquipmentImageUrls()

  // Need at least a handful of images to make the marquee look good
  if (images.length < 4) return null

  return (
    <section className="overflow-hidden bg-[#fffaf0] py-16 sm:py-20 dark:bg-neutral-950">
      {/* heading */}
      <div className="mx-auto mb-10 max-w-7xl px-4 text-center sm:px-6">
        <span className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-amber-600 uppercase dark:text-amber-400">
          Our Equipment
        </span>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
          Thousands of machines,{" "}
          <span className="bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent dark:from-amber-400 dark:to-amber-500">
            ready to rent
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400">
          Browse real listings from verified suppliers — excavators, cranes,
          generators, cameras, and more.
        </p>
      </div>

      {/* marquee */}
      <MarqueeTrack images={images} />
    </section>
  )
}
