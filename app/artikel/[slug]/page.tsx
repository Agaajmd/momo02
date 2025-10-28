// src/app/artikel/[slug]/page.tsx
// ❌ JANGAN PAKAI "use client"

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Image from "next/image";
import Link from "next/link";
import DynamicClientEffects from "./ClientEffects"; // opsional efek scroll
import type { Metadata } from "next";

interface ArticleData {
  title: string;
  date: string;
  image?: string;
  video?: string;
  content: string;
}

export async function generateStaticParams() {
  const articlesDir = path.join(process.cwd(), "content", "articles");
  const files = fs.readdirSync(articlesDir);

  return files.map((filename) => ({
    slug: filename.replace(/\.md$/, ""),
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const filePath = path.join(process.cwd(), "content", "articles", `${params.slug}.md`);
  if (!fs.existsSync(filePath)) return { robots: { index: false, follow: false } };
  const fileContent = fs.readFileSync(filePath, "utf8");
  const { data } = matter(fileContent);
  const title = data.title || `${params.slug} | Artikel`;
  const description = data.excerpt || "Baca artikel Momo Florist seputar bunga dan tips florist.";
  const image = data.image || "/newest-Momo-Florist-Logo.png";
  const url = `https://momoflorist.com/artikel/${params.slug}`;
  return {
    title,
    description,
    alternates: { canonical: `/artikel/${params.slug}` },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

// single generateMetadata defined above

export default function ArtikelDetailPage({ params }: { params: { slug: string } }) {
  const filePath = path.join(process.cwd(), "content", "articles", `${params.slug}.md`);

  if (!fs.existsSync(filePath)) return notFound();

  const fileContent = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContent);

  const article: ArticleData = {
    title: data.title || "Untitled",
    date: data.date || "",
    image: data.image || undefined,
    video: data.video || undefined,
    content,
  };

  // Hitung waktu baca
  const wordCount = article.content.split(/\s+/).length;
  const readTime = Math.ceil(wordCount / 200);

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 relative">
      {/* Efek client-side (opsional) */}
      <DynamicClientEffects />

      {/* Breadcrumb */}
      <nav className="text-sm mb-6 text-gray-500 flex items-center gap-2">
        <a href="/" className="hover:text-purple-600">🏠 Beranda</a>
        <span>/</span>
  <Link href="/artikel" className="hover:text-purple-600">Artikel</Link>
        <span>/</span>
        <span className="text-purple-700 font-semibold line-clamp-1">{article.title}</span>
      </nav>

      {/* Judul */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-gradient mb-3 leading-tight drop-shadow-sm">
        {article.title}
      </h1>

      {/* Tanggal & waktu baca */}
      <div className="text-sm text-gray-500 italic mb-6 flex items-center gap-4">
        🗓️ {article.date}
        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
          ⏱️ {readTime} menit baca
        </span>
      </div>

      {/* ✅ Hero Image / Video */}
      {article.image && (
        <div className="relative w-full h-80 md:h-[450px] rounded-xl overflow-hidden shadow-2xl mb-10 group">
          <Image
            src={(function encodePath(p: string){if(!p) return ''; if(p.startsWith('http')) return p; const hasLead=p.startsWith('/'); const parts=p.split('/').map(encodeURIComponent); const enc=parts.join('/').replace(/%2F/g,'/'); return hasLead?`/${enc.replace(/^\//,'')}`:enc})(article.image)}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-[2deg]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:opacity-50 transition-opacity duration-500" />
        </div>
      )}

{data.video && (
  <video
    src={data.video}
    className="w-full rounded-xl shadow-lg my-6"
    autoPlay
    loop
    muted
    playsInline
  />
)}

      {/* Garis pemisah */}
      <div className="w-full h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 rounded-full mb-10 shadow-lg" />

      {/* Konten markdown */}
      <article className="prose prose-purple max-w-none text-gray-900 dark:text-gray-100 prose-headings:font-semibold prose-p:leading-relaxed prose-img:rounded-xl">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {article.content}
        </ReactMarkdown>
      </article>

      {/* Footer */}
      <div className="mt-20 border-t pt-6 text-sm text-center text-gray-400">
        © {new Date().getFullYear()} Momo Florist. Semua Hak Dilindungi.
      </div>
    </div>
  );
}
