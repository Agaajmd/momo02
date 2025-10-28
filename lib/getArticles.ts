import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface ArticleMeta {
  title: string;
  date: string;
  excerpt: string;
  image?: string;
  video?: string;
  slug: string;
}

export function getArticles(): ArticleMeta[] {
  const articlesDir = path.join(process.cwd(), "content", "articles"); // ✅ folder kamu
  const files = fs.readdirSync(articlesDir);

  const articles: ArticleMeta[] = files.map((filename) => {
    const filePath = path.join(articlesDir, filename);
    const fileContent = fs.readFileSync(filePath, "utf8");
    const { data } = matter(fileContent);

    return {
      title: data.title || "Untitled",
      date: data.date || "",
      excerpt: data.excerpt || "Tidak ada deskripsi.",
      image: data.image || "/images/artikel/default.jpg",
      video: data.video || "",
      slug: filename.replace(/\.md$/, ""),
    };
  });

  // urutkan terbaru
  articles.sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA;
  });

  return articles;
}

export function getArticle(slug: string) {
  const articlesDir = path.join(process.cwd(), "content", "articles");
  const filePath = path.join(articlesDir, `${slug}.md`);
  const fileContent = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContent);

  return {
    meta: {
      title: data.title || "Untitled",
      date: data.date || "",
      excerpt: data.excerpt || "Tidak ada deskripsi.",
      image: data.image || "/images/artikel/default.jpg",
      video: data.video || "",
      slug,
    },
    content,
  };
}
