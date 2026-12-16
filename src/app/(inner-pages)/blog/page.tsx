import Blog from "@/components/inner-pages/blog";


import { Metadata } from "next"
export const metadata: Metadata = {
  title: "Blog - Arigo - Creative Agency & Portfolio Next JS Template",
  description: "Latest news and updates from the Arigo website.",
}

export default function BlogPage() {
  return (
    <Blog />
  )
}
