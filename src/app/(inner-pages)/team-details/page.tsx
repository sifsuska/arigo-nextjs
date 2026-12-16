
import TeamDetails from "@/components/inner-pages/team-details"
import { Metadata } from "next"
export const metadata: Metadata = {
  title: "Team Details - Arigo - Creative Agency & Portfolio Next JS Template",
  description: "Team details and updates from the Arigo website.",
}

export default function TeamDetailsPage() {
  return (
    <TeamDetails />
  )
}
