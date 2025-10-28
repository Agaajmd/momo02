// src/app/artikel/page.tsx

import Link from "next/link";
import Image from "next/image";
import { getArticles, ArticleMeta } from "../../lib/getArticles";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/artikel" },
}


// Server Component (tanpa "use client")
export default function ArtikelPage() {
  const articles: ArticleMeta[] = getArticles();

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-14 
        bg-gradient-to-r from-purple-600 via-pink-500 to-red-400 
        text-transparent bg-clip-text drop-shadow-md">
        📚 Artikel & Tips Florist
      </h1>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article, i) => (
          <Link
            key={article.slug}
            href={`/artikel/${article.slug}`}
            className="group relative transform transition-all duration-500 ease-out
              hover:scale-[1.03] hover:-translate-y-1 hover:shadow-xl
              border border-purple-100 dark:border-zinc-700 
              bg-white dark:bg-zinc-900
              rounded-2xl overflow-hidden shadow-md
              hover:ring-2 hover:ring-purple-400/40 animate-fade-in-up"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            {/* ✅ thumbnail image */}
            <div className="relative w-full h-48 overflow-hidden">
              <Image
                src={(article.image && typeof article.image === 'string' ? article.image : "/images/artikel/buket.jpg")}
                alt={article.title}
                fill
                sizes="(max-width: 768px) 100vw,
                        (max-width: 1200px) 50vw,
                        33vw"
                className="object-cover transition-transform duration-700 ease-out 
                  group-hover:scale-110 group-hover:rotate-1"
              />
              <div className="absolute inset-0 bg-gradient-to-t 
                from-black/40 via-transparent to-transparent 
                group-hover:opacity-60 transition-opacity duration-300" />
            </div>

            <div className="p-6 space-y-3">
              <h2 className="text-xl font-bold text-purple-800 dark:text-purple-200 
                group-hover:text-purple-600 transition-colors duration-300">
                {article.title}
              </h2>
              <p className="text-sm text-gray-400 dark:text-gray-500">
                {article.date}
              </p>
              <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-3">
                {article.excerpt}
              </p>

              {isRecent(article.date) && (
                <span className="inline-block text-xs font-semibold px-2 py-1 
                  bg-purple-100 text-purple-700 rounded-full mt-2 animate-pulse">
                  🌟 Baru
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-20 text-center text-sm text-gray-400 dark:text-gray-600 select-none">
        🌼 Menampilkan {articles.length} artikel
      </div>
    </div>
  );
}

function isRecent(dateStr: string) {
  try {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = diff / (1000 * 60 * 60 * 24);
    return days <= 7;
  } catch {
    return false;
  }
}
