import { Banner } from "@/components/shared/Banner"
import FeaturedEquipmentsPage from "@/components/shared/FeaturedEquipments"
import PopularCategory from "@/components/shared/PopularCategory"
import HowItWorksPage from "@/components/shared/ItWorks"
import Workflow from "@/components/shared/Workflow"
import DiscoveryAnimation from "@/components/shared/DiscoveryAnimation"
import Contact from "@/components/shared/Contact"
import MarqueeImageAnimation from "@/components/shared/MarqueeImageAnimation"

// The homepage reads equipment straight from MongoDB, so it must render on
// every request instead of being frozen as static HTML at build time.
export const dynamic = "force-dynamic"

export default function Page() {
  return (
    <>
      {/* <Navbar /> */}
      <Banner />
      <PopularCategory />
      <FeaturedEquipmentsPage />
      <DiscoveryAnimation/>
      <Workflow/>
     
      <HowItWorksPage />
      <Contact/>
      <MarqueeImageAnimation/>
       
    </>
  )
}
