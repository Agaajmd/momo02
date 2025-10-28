import HomepageClient from "@/components/homepage-client"
import type { Metadata } from "next"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return <HomepageClient />
}
