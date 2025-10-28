import type { Metadata } from "next"

export const metadata: Metadata = {
  alternates: { canonical: "/bunga-meja" },
}

export default function BungaMejaLayout({ children }: { children: React.ReactNode }) {
  return children
}
