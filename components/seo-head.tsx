// components/ui/seo-head.tsx

import Head from 'next/head'

interface SEOHeadProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: string
  keywords?: string[]
}

export default function SEOHead({
  title = "Momo Florist | Toko Bunga Online Surabaya - Hand Bouquet, Bunga Papan & Standing Flower",
  description = "Momo Florist adalah toko bunga online terpercaya di Surabaya. Melayani pemesanan bunga papan, hand bouquet, dan standing flower dengan pengiriman cepat 2 jam & gratis ongkir.",
  image = "/newest-Momo-Florist-Logo.png",
  url = "https://momoflorist.com",
  type = "website",
  keywords = [
    "Toko Bunga Surabaya",
    "Karangan Bunga Surabaya",
    "Florist Surabaya",
    "Bunga Papan Surabaya",
    "Hand Bouquet Surabaya",
    "Standing Flower Surabaya",
    "Pesan Bunga Online Surabaya",
    "Toko Bunga 24 Jam Surabaya"
  ]
}: SEOHeadProps) {
  const fullImageUrl = image.startsWith("http") ? image : `${url}${image}`

  const schemaOrgJSONLD = {
    "@context": "https://schema.org",
    "@type": "Florist",
    name: "Momo Florist",
    url: url,
    image: fullImageUrl,
    description: description,
    telephone: "+62895802599444",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Kayoon No. XX",
      addressLocality: "Surabaya",
      addressRegion: "Jawa Timur",
      postalCode: "601XX",
      addressCountry: "ID"
    },
    openingHours: "Mo-Su 00:00-23:59",
    sameAs: [
      "https://facebook.com/momoflorist",
      "https://instagram.com/momoflorist"
    ]
  }

  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(", ")} />
      <meta name="author" content="Momo Florist" />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={fullImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Momo Florist Surabaya" />
      <meta property="og:locale" content="id_ID" />
      <meta property="og:site_name" content="Momo Florist" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImageUrl} />
      <meta name="twitter:image:alt" content="Momo Florist - Toko Bunga Surabaya" />

      {/* Canonical & Language Tags */}
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="id" href={url} />
      <link rel="alternate" hrefLang="x-default" href={url} />

      {/* Geo Meta Tags (SEO Lokal) */}
      <meta name="geo.region" content="ID-JI" />
      <meta name="geo.placename" content="Surabaya" />
      <meta name="geo.position" content="-7.2575;112.7521" />
      <meta name="ICBM" content="-7.2575, 112.7521" />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrgJSONLD) }}
      />
    </Head>
  )
}
