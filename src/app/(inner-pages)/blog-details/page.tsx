
import BlogDetails from "@/components/inner-pages/blog-details";


import { Metadata } from "next"
export const metadata: Metadata = {
  title: "Blog Details - Arigo - Creative Agency & Portfolio Next JS Template",
  description: "Latest news and updates from the Arigo website.",
}

export default function BlogDetailsPage() {
  return (
    <BlogDetails />
  )
}
