
import HomeOne from "@/components/homes/home-1"
import { Metadata } from "next"
export const metadata: Metadata = {
  title: "Arigo - Creative Agency & Portfolio Next JS Template",
  description: "Home One  of the Arigo website.",
}

export default function HomePage() {
  return (
    <HomeOne />
  )
}
