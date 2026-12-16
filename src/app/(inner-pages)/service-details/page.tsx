
import ServiceDetails from "@/components/inner-pages/service-details"
import { Metadata } from "next"
export const metadata: Metadata = {
  title: "Services Details Arigo - Creative Agency & Portfolio Next JS Template",
  description: "Explore the services offered by Arigo.",
}

export default function ServiceDetailsPage() {
  return (
    <ServiceDetails />
  )
}
