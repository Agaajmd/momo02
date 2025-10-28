import type { Metadata } from "next"

export const metadata: Metadata = {
  alternates: { canonical: "/hand-bouquet" },
}

export default function HandBouquetLayout({ children }: { children: React.ReactNode }) {
  return children
}
