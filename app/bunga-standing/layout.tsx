import type { Metadata } from "next"

export const metadata: Metadata = {
  alternates: { canonical: "/bunga-standing" },
}

export default function BungaStandingLayout({ children }: { children: React.ReactNode }) {
  return children
}
