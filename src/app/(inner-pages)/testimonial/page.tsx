
import Testimonial from "@/components/inner-pages/testimonial"
import { Metadata } from "next"
export const metadata: Metadata = {
  title: "Testimonial - Arigo - Creative Agency & Portfolio Next JS Template",
  description: "Customer reviews and testimonials from the Arigo website.",
}

export default function TestimonialPage() {
  return (
    <Testimonial />
  )
}
