import type React from "react"
import { compileMDX } from "next-mdx-remote/rsc"
import fs from "fs"
import path from "path"
import matter from "gray-matter"
import remarkGfm from "remark-gfm"
import { defaultLocale } from "@/i18n/config"

export type Policy = {
  app: string
  title: string
  description: string
  lastUpdated: string
  content: React.ReactNode
  locale: string
}

const policiesDirectory = path.join(process.cwd(), "policies")

function buildPolicy(
  app: string,
  data: Record<string, unknown>,
  compiledContent: React.ReactNode,
  locale: string,
): Policy {
  return {
    app,
    title: (data.title as string) || "Privacy Policy",
    description: (data.description as string) || "",
    lastUpdated: (data.lastUpdated as string) || new Date().toISOString(),
    content: compiledContent,
    locale,
  }
}

export function getAllPolicyApps(): string[] {
  if (!fs.existsSync(policiesDirectory)) return []
  return fs.readdirSync(policiesDirectory).filter((entry) =>
    fs.statSync(path.join(policiesDirectory, entry)).isDirectory()
  )
}

export async function getPolicyByApp(app: string, locale: string = defaultLocale): Promise<Policy | null> {
  try {
    const filePath = path.join(policiesDirectory, app, `${locale}.md`)

    if (!fs.existsSync(filePath) && locale !== defaultLocale) {
      return getPolicyByApp(app, defaultLocale)
    }

    if (!fs.existsSync(filePath)) return null

    const fileContent = fs.readFileSync(filePath, "utf8")
    const { data, content } = matter(fileContent)
    const { content: compiled } = await compileMDX({
      source: content,
      options: {
        parseFrontmatter: true,
        mdxOptions: { remarkPlugins: [remarkGfm] },
      },
    })

    return buildPolicy(app, data, compiled, locale)
  } catch {
    return null
  }
}

export function getPolicyLocales(app: string): string[] {
  const appDir = path.join(policiesDirectory, app)
  if (!fs.existsSync(appDir)) return []
  return fs.readdirSync(appDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""))
}
