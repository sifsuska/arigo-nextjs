import Team from "@/components/inner-pages/team"
import { Metadata } from "next"
export const metadata: Metadata = {
  title: "Team - Arigo - Creative Agency & Portfolio Next JS Template",
  description: "Team and updates from the Arigo website.",
}

export default function TeamPage() {
  return (
    <Team />
  )
}
