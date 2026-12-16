import Contact from "@/components/inner-pages/contact";

import { Metadata } from "next"
export const metadata: Metadata = {
  title: "Contact Arigo - Creative Agency & Portfolio Next JS Template",
  description: "Contact information for the Arigo website.",
}

export default function ContactPage() {
  return (
    <Contact />
  )
}
