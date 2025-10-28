import type { Metadata } from "next"

export const metadata: Metadata = {
  alternates: { canonical: "/bunga-papan" },
}

export default function BungaPapanLayout({ children }: { children: React.ReactNode }) {
  return children
}
