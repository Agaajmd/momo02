import type { Metadata } from "next"

export const metadata: Metadata = {
  alternates: { canonical: "/bunga-papan-mini" },
}

export default function BungaPapanMiniLayout({ children }: { children: React.ReactNode }) {
  return children
}
