import dynamic from "next/dynamic"
import Hero from "@/components/hero"
import Services from "@/components/services"
import About from "@/components/about"
import { getLatestPosts } from "@/lib/blog"

const Portfolio = dynamic(() => import("@/components/portfolio"))
const BlogPreview = dynamic(() => import("@/components/blog-preview"))
const Testimonials = dynamic(() => import("@/components/testimonials"))
const CTA = dynamic(() => import("@/components/cta"))
const Contact = dynamic(() => import("@/components/contact"))

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const posts = await getLatestPosts(locale);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <Services />
      <About />
      <Portfolio />
      <BlogPreview posts={posts} />
      <Testimonials />
      <CTA />
      <Contact />
    </main>
  )
}
