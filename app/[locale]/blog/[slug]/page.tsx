import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPostBySlug, getAllPosts, getPostLocales } from "@/lib/blog";
import { Badge } from "@/components/ui/badge";
import { HiCalendar, HiClock, HiArrowLeft, HiTag, HiLanguage } from "react-icons/hi2";
import { locales } from "@/i18n/config";

type BlogPostPageProps = {
  params: Promise<{ slug: string; locale: string }>;
};

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPostBySlug(slug, locale);

  if (!post) {
    return { title: "Post Not Found | DenkiLab" };
  }

  return {
    title: `${post.title} | DenkiLab Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      authors: [post.author],
      publishedTime: post.date,
      images: post.image ? [{ url: post.image }] : [],
    },
  };
}

export async function generateStaticParams() {
  const posts = await getAllPosts();

  return posts.flatMap((post) =>
    locales.map((locale) => ({
      slug: post.slug,
      locale,
    }))
  );
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { locale, slug } = await params;
  const post = await getPostBySlug(slug, locale);
  const availableLocales = await getPostLocales(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="container py-24 md:py-32 max-w-4xl">
      <div className="mb-8">
        <Link
          href={`/${locale}/blog`}
          className="flex items-center text-muted-foreground hover:text-foreground mb-8"
        >
          <HiArrowLeft className="mr-2 h-4 w-4" />
          Back to all posts
        </Link>

        <Badge variant="outline" className="bg-primary/10 text-primary mb-4">
          {post.category}
        </Badge>

        <h1 className="text-3xl md:text-5xl font-bold font-heading tracking-tight mb-4">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center text-sm text-muted-foreground mb-8 gap-x-6 gap-y-2">
          <div className="flex items-center">
            <HiCalendar className="mr-1 h-4 w-4" />
            <span>{post.date}</span>
          </div>
          <div className="flex items-center">
            <HiClock className="mr-1 h-4 w-4" />
            <span>{post.readingTime} min read</span>
          </div>
          {availableLocales.length > 1 && (
            <div className="flex space-x-2 items-center">
              <HiLanguage className="h-4 w-4 text-muted-foreground" />
              <div className="text-sm text-muted-foreground">
                {availableLocales.map((availLocale, i) => (
                  <span key={availLocale} className="inline-block">
                    {i > 0 && ", "}
                    <Link
                      href={`/${availLocale}/blog/${slug}`}
                      className={`hover:text-primary ${
                        availLocale === locale ? "font-medium" : ""
                      }`}
                    >
                      {availLocale.toUpperCase()}
                    </Link>
                  </span>
                ))}
              </div>
            </div>
          )}
          <div>
            By <span className="font-medium">{post.author}</span>
          </div>
        </div>

        {post.image && (
          <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden rounded-lg mb-8">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
            />
          </div>
        )}
      </div>

      <article className="prose prose-invert max-w-none mdx-content">
        {post.content}
      </article>

      {post.tags.length > 0 && (
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex items-center space-x-2">
            <HiTag className="h-4 w-4 text-muted-foreground" />
            <div className="text-sm text-muted-foreground">
              Tags:{" "}
              {post.tags.map((tag, i) => (
                <span key={tag} className="inline-block">
                  {i > 0 && ", "}
                  <span className="hover:text-primary">{tag}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
