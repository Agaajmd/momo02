"use client"

import { motion } from "framer-motion"
import { Phone, MessageCircle, MapPin, Clock, Instagram, ArrowRight } from "lucide-react"
import dynamic from "next/dynamic"
import WhatsAppButton from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { bungaPapan as papanList, bungaPapanMini as miniList, bungaStanding as standingList, handBouquet as bouquetList, bungaMeja as mejaList } from "@/lib/imageLists"

// Lazy load heavy components
const MobileProductGrid = dynamic(() => import("@/components/mobile-product-grid"), {
  ssr: false,
  loading: () => (
    <div className="grid grid-cols-3 gap-3 md:gap-6">
      <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-3xl animate-pulse"></div>
      <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-3xl animate-pulse"></div>
      <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-3xl animate-pulse"></div>
    </div>
  ),
})
const MapsEmbed = dynamic(() => import("@/components/maps-embed-final"), {
  ssr: false,
  loading: () => <div className="w-full h-64 bg-gray-200 dark:bg-gray-800 rounded-3xl animate-pulse" />,
})

// Build gallery from ALL product images used across pages
const imageSrcs = [
  ...papanList.duka,
  ...papanList.wedding,
  ...papanList.sukses,
  ...miniList.mini,
  ...miniList.sterofoam,
  ...standingList,
  ...bouquetList,
  ...mejaList,
]

// Deduplicate by src and derive a readable title from filename
const galleryImages = Array.from(new Set(imageSrcs)).map((src) => {
  const file = (src.split('/').pop() || '').replace(/\.[^/.]+$/, '')
  const name = file.replace(/[-_%]+/g, ' ')
  return { src, alt: name || 'Produk', title: name || 'Produk' }
})

export default function GalleryPage() {
  const whatsappNumber = "6281213142558"
  const phoneNumber = "0812-3455-3341"

  // Dummy data for each section (replace with real data as needed)
  // Sections Bunga Salib dan Bunga Potong Pita dihapus sesuai permintaan

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[#CDB6BD] dark:bg-[#2F3134] py-12 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-[#EDE6DE] mb-6">
              <span className="bg-gradient-to-r from-[#8B5A9F] to-[#A67FA3] bg-clip-text text-transparent">
                Gallery Kami
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-800 dark:text-[#C6BBAE] mb-8 max-w-4xl mx-auto leading-relaxed">
              Lihat koleksi karya terbaik kami - dari <span className="font-bold">bunga papan</span>, <span className="font-bold">standing flower</span>, dan <span className="font-bold">hand bouquet</span> hingga <span className="font-bold">dekorasi bunga</span> yang memukau.{" "}
              <span className="font-semibold text-[#8B5A9F] dark:text-[#BFA2DB]">Semua karya dibuat dengan kualitas premium dan harga terjangkau.</span>
            </p>
            <div className="flex flex-col items-center gap-4">
              <WhatsAppButton
                message="Halo, saya tertarik dengan karya-karya di gallery Momo Florist"
                className="bg-gradient-to-r from-[#BFA2DB] to-[#D4C3A6] text-white font-bold rounded-full px-8 py-4 transition-all duration-200 transform hover:scale-105 text-base border-none shadow-lg drop-shadow-[0_1px_8px_rgba(191,162,219,0.7)] min-w-[200px] h-12 ring-2 ring-[#BFA2DB]/60 hover:ring-[#D4C3A6]/80"
                hideIcon
              >
                Konsultasi Design
              </WhatsAppButton>
              <Button
                variant="ghost"
                size="lg"
                className="border-2 border-white text-white font-bold rounded-full px-8 py-3 transition-all duration-200 transform hover:scale-105 min-w-[200px] h-12 bg-transparent shadow-lg drop-shadow-[0_1px_8px_rgba(191,162,219,0.7)] hover:bg-[#BFA2DB] hover:text-white hover:border-[#BFA2DB]"
                asChild
              >
                <a href="tel:081234553341" className="flex items-center justify-center space-x-2">
                  <span>Telepon Langsung</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section: Bunga Salib & Bunga Potong Pita dihapus */}

      {/* Section: Gallery */}
      <section className="py-16 md:py-24 bg-[#CDB6BD] dark:bg-[#2F3134]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-[#EDE6DE] mb-4">Gallery Karya Terbaik</h2>
            <p className="text-lg text-gray-800 dark:text-[#C6BBAE] max-w-2xl mx-auto mb-8">
              Lihat koleksi karya terbaik kami dari berbagai kategori <span className="font-bold">bunga dan dekorasi</span>. Inspirasi untuk <span className="font-bold">wedding</span>, <span className="font-bold">event</span>, <span className="font-bold">ulang tahun</span> dan <span className="font-bold">acara spesial</span> Anda.
            </p>
          </motion.div>
          <MobileProductGrid products={galleryImages} columns={3} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 md:py-24 bg-[#CDB6BD] dark:bg-[#2F3134] overflow-hidden rounded-b-[3rem]">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">Tertarik dengan Karya Kami?</h2>
            <p className="text-xl text-gray-800 dark:text-[#C6BBAE] mb-8">
              Konsultasikan kebutuhan <span className="font-bold">bunga dan dekorasi</span> Anda dengan tim ahli kami. <span className="font-bold">Gratis konsultasi</span>, hasil memuaskan untuk segala jenis acara!
            </p>
            <div className="flex flex-col items-center gap-4">
              <WhatsAppButton
                message="Halo, saya tertarik dengan karya di gallery dan ingin konsultasi dengan Momo Florist"
                className="bg-gradient-to-r from-[#BFA2DB] to-[#D4C3A6] text-white font-bold rounded-full px-8 py-4 transition-all duration-200 transform hover:scale-105 text-base border-none shadow-lg drop-shadow-[0_1px_8px_rgba(191,162,219,0.7)] min-w-[200px] h-12 ring-2 ring-[#BFA2DB]/60 hover:ring-[#D4C3A6]/80"
                hideIcon
              >
                Konsultasi Gratis
              </WhatsAppButton>
              <Button
                variant="ghost"
                size="lg"
                className="border-2 border-white text-white font-bold rounded-full px-8 py-3 transition-all duration-200 transform hover:scale-105 min-w-[200px] h-12 bg-transparent shadow-lg drop-shadow-[0_1px_8px_rgba(191,162,219,0.7)] hover:bg-[#BFA2DB] hover:text-white hover:border-[#BFA2DB]"
                asChild
              >
                <a href="tel:081234553341" className="flex items-center justify-center space-x-2">
                  <span>Telepon: 0812-3455-3341</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
