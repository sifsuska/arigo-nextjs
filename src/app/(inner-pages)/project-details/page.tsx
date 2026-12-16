
import ProjectDetails from "@/components/inner-pages/project-details";


import { Metadata } from "next"
export const metadata: Metadata = {
  title: "Project Details - Arigo - Creative Agency & Portfolio Next JS Template",
  description: "Project details and updates from the Arigo website.",
}

export default function ProjectDetailsPage() {
  return (
    <ProjectDetails />
  )
}
