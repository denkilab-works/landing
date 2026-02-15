import type React from "react"
import { compileMDX } from "next-mdx-remote/rsc"
import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { defaultLocale } from "@/i18n/config"

export type Post = {
  slug: string
  title: string
  date: string
  category: string
  excerpt: string
  image?: string
  author: string
  readingTime: number
  tags: string[]
  content: React.ReactNode
  locale: string
}

const postsDirectory = path.join(process.cwd(), "posts")

function buildPost(
  slug: string,
  data: Record<string, unknown>,
  compiledContent: React.ReactNode,
  locale: string,
): Post {
  return {
    slug,
    title: (data.title as string) || "Untitled",
    date: (data.date as string) || new Date().toISOString(),
    category: (data.category as string) || "Uncategorized",
    excerpt: (data.excerpt as string) || "",
    image: data.image as string | undefined,
    author: (data.author as string) || "Anonymous",
    readingTime: (data.readingTime as number) || 5,
    tags: (data.tags as string[]) || [],
    content: compiledContent,
    locale,
  }
}

export async function getAllPosts(locale: string = defaultLocale): Promise<Post[]> {
  const localeDir = path.join(postsDirectory, locale)

  if (!fs.existsSync(localeDir)) {
    if (locale !== defaultLocale) return getAllPosts(defaultLocale)
    return []
  }

  const mdxFiles = fs.readdirSync(localeDir).filter((f) => f.endsWith(".mdx"))

  const posts = await Promise.all(
    mdxFiles.map(async (file) => {
      const fileContent = fs.readFileSync(path.join(localeDir, file), "utf8")
      const { data, content } = matter(fileContent)
      const { content: compiled } = await compileMDX({
        source: content,
        options: { parseFrontmatter: true },
      })
      return buildPost(file.replace(/\.mdx$/, ""), data, compiled, locale)
    }),
  )

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export async function getLatestPosts(locale: string = defaultLocale): Promise<Post[]> {
  const posts = await getAllPosts(locale)
  return posts.slice(0, 3)
}

export async function getPostBySlug(slug: string, locale: string = defaultLocale): Promise<Post | null> {
  try {
    const filePath = path.join(postsDirectory, locale, `${slug}.mdx`)

    if (!fs.existsSync(filePath) && locale !== defaultLocale) {
      return getPostBySlug(slug, defaultLocale)
    }

    const fileContent = fs.readFileSync(filePath, "utf8")
    const { data, content } = matter(fileContent)
    const { content: compiled } = await compileMDX({
      source: content,
      options: { parseFrontmatter: true },
    })

    return buildPost(slug, data, compiled, locale)
  } catch {
    return null
  }
}

export function getPostLocales(slug: string): string[] {
  return fs.readdirSync(postsDirectory).filter((locale) => {
    return fs.existsSync(path.join(postsDirectory, locale, `${slug}.mdx`))
  })
}
