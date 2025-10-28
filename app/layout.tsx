import Script from "next/script";
import dynamic from "next/dynamic";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
const RoutePreloader = dynamic(() => import("@/components/route-preloader"));
const SocialSidebar = dynamic(() => import("@/components/social-sidebar"));
const FloatingWhatsAppButton = dynamic(() => import("@/components/floating-whatsapp-button"));
import { Suspense } from "react";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial"],
  adjustFontFallback: true,
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="light" style={{colorScheme: "light"}}>
      <body className={inter.className}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17511295011"
          strategy="afterInteractive"
        />  

        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17511295011');
          `}
        </Script>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-blue-600 text-white p-2 z-50">
          Skip to main content
        </a>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false} enableColorScheme={false}>
          <RoutePreloader />
          {/* Social Sidebar - Desktop only */}
          <Suspense fallback={<div className="hidden lg:block fixed left-4 top-1/2 transform -translate-y-1/2 z-50 w-12 h-40 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse" />}>
            <SocialSidebar />
          </Suspense>
          {/* Floating WhatsApp Button - Mobile only */}
          <Suspense fallback={<div className="lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full animate-pulse" />}>
            <FloatingWhatsAppButton />
          </Suspense>
          <Navigation />
          <main id="main-content" className="min-h-screen" role="main">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}




export const metadata: Metadata = {
  metadataBase: new URL("https://momoflorist.com"),
  title: {
    default: "Momo Florist – Toko Bunga Online Surabaya | Bunga Papan, Hand Bouquet",
    template: "%s | Momo Florist",
  },
  description:
    "Momo Florist adalah toko bunga online terpercaya di Surabaya. Kami spesialis bunga papan, hand bouquet, standing flower, dan bunga wedding dengan pengiriman cepat dan gratis ongkir di Surabaya.",
  applicationName: "Momo Florist",
  authors: [{ name: "Momo Florist" }],
  creator: "Momo Florist",
  publisher: "Momo Florist",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/newest-Momo-Florist-Logo.png",
    shortcut: "/newest-Momo-Florist-Logo.png",
    apple: "/newest-Momo-Florist-Logo.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    url: "https://momoflorist.com",
    title: "Momo Florist – Toko Bunga Online Surabaya | Bunga Papan, Hand Bouquet",
    siteName: "Momo Florist",
    description:
      "Momo Florist, toko bunga online di Surabaya, spesialis bunga papan, hand bouquet, standing flower, dan bunga wedding. Pengiriman cepat 2 jam dan gratis ongkir di Surabaya.",
    images: [
      {
        url: "/newest-Momo-Florist-Logo.png",
        width: 1200,
        height: 630,
        alt: "Momo Florist",
      },
    ],
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Momo Florist – Toko Bunga Online Surabaya | Bunga Papan, Hand Bouquet",
    description:
      "Toko bunga online terpercaya di Surabaya. Spesialis bunga papan, hand bouquet, standing flower, bunga wedding. Free ongkir Surabaya, pengerjaan cepat 2 jam.",
    images: ["/newest-Momo-Florist-Logo.png"],
  },
  keywords: [
    "Momo Florist Surabaya",
    "Toko Bunga Online Surabaya",
    "Bunga Papan Surabaya",
    "Hand Bouquet Surabaya",
    "Standing Flower Surabaya",
    "Bunga Meja Surabaya",
    "Bunga Duka Cita Surabaya",
    "Bunga Wedding Surabaya",
    "Pesan Bunga Online Surabaya",
    "Toko Bunga 24 Jam Surabaya",
  ],
  category: "shopping",
}

export const viewport: Viewport = {
  themeColor: "#BFA2DB",
}



