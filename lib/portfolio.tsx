import type React from "react"
import { compileMDX } from "next-mdx-remote/rsc"
import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { defaultLocale } from "@/i18n/config"

export type Project = {
  slug: string
  title: string
  category: "mobile" | "web" | "design"
  description: string
  image?: string
  tags: string[]
  content: React.ReactNode
  locale: string
}

const projectsDirectory = path.join(process.cwd(), "projects")

function buildProject(
  slug: string,
  data: Record<string, unknown>,
  compiledContent: React.ReactNode,
  locale: string,
): Project {
  return {
    slug,
    title: (data.title as string) || "Untitled",
    category: (data.category as "mobile" | "web" | "design") || "web",
    description: (data.description as string) || "",
    image: data.image as string | undefined,
    tags: (data.tags as string[]) || [],
    content: compiledContent,
    locale,
  }
}

export async function getAllProjects(locale: string = defaultLocale): Promise<Project[]> {
  const localeDir = path.join(projectsDirectory, locale)

  if (!fs.existsSync(localeDir)) {
    if (locale !== defaultLocale) return getAllProjects(defaultLocale)
    return []
  }

  const mdxFiles = fs.readdirSync(localeDir).filter((f) => f.endsWith(".mdx"))

  const projects = await Promise.all(
    mdxFiles.map(async (file) => {
      const fileContent = fs.readFileSync(path.join(localeDir, file), "utf8")
      const { data, content } = matter(fileContent)
      const { content: compiled } = await compileMDX({
        source: content,
        options: { parseFrontmatter: true },
      })
      return buildProject(file.replace(/\.mdx$/, ""), data, compiled, locale)
    }),
  )

  return projects
}

export async function getProjectsByCategory(
  category: string,
  locale: string = defaultLocale,
): Promise<Project[]> {
  const projects = await getAllProjects(locale)
  return projects.filter((p) => p.category === category)
}

export async function getProjectBySlug(slug: string, locale: string = defaultLocale): Promise<Project | null> {
  try {
    const filePath = path.join(projectsDirectory, locale, `${slug}.mdx`)

    if (!fs.existsSync(filePath) && locale !== defaultLocale) {
      return getProjectBySlug(slug, defaultLocale)
    }

    const fileContent = fs.readFileSync(filePath, "utf8")
    const { data, content } = matter(fileContent)
    const { content: compiled } = await compileMDX({
      source: content,
      options: { parseFrontmatter: true },
    })

    return buildProject(slug, data, compiled, locale)
  } catch {
    return null
  }
}

export function getProjectLocales(slug: string): string[] {
  return fs.readdirSync(projectsDirectory).filter((locale) => {
    return fs.existsSync(path.join(projectsDirectory, locale, `${slug}.mdx`))
  })
}
