import { MetadataRoute } from 'next'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

// Export a static value for compatibility with static export
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://momoflorist.com'
  const lastModified = new Date()
  
  // Define all static routes with detailed metadata
  const routes = [
    {
      url: `${baseUrl}`,
      lastModified,
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/artikel`,
      lastModified,
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/bunga-meja`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/bunga-papan`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/bunga-papan-mini`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/bunga-standing`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/hand-bouquet`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ]

  // Add article pages
  try {
    const articlesDir = path.join(process.cwd(), 'content', 'articles')
    const files = fs.readdirSync(articlesDir)
    for (const filename of files) {
      if (!filename.endsWith('.md')) continue
      const slug = filename.replace(/\.md$/, '')
      const filePath = path.join(articlesDir, filename)
      const fileContent = fs.readFileSync(filePath, 'utf8')
      const { data } = matter(fileContent)
      const modified = data.date ? new Date(data.date) : lastModified
      routes.push({
        url: `${baseUrl}/artikel/${slug}`,
        lastModified: modified,
        changeFrequency: 'monthly',
        priority: 0.6,
      })
    }
  } catch (e) {
    // ignore if content folder missing during certain builds
  }

  return routes
}
