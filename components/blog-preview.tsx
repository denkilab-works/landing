import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { HiArrowRight } from "react-icons/hi2";
import { PostCard } from "@/components/content/post-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale, PostMeta } from "@/core/content/entities";

type BlogPreviewProps = {
  readonly posts: readonly PostMeta[];
  readonly locale: Locale;
};

/**
 * Interface Adapters — anteprima degli ultimi articoli in home.
 *
 * Non e' piu' un Client Component. Prima era `"use client"` e riceveva
 * l'oggetto Post completo, il cui campo `content` conteneva l'albero React
 * dell'MDX compilato: quell'albero attraversava il confine server/client
 * dentro il payload RSC senza essere mai renderizzato, perche' il componente
 * legge solo i metadati. Ora riceve `PostMeta`, che e' puro dato.
 */
export async function BlogPreview({ posts, locale }: BlogPreviewProps) {
  if (posts.length === 0) return null;

  const t = await getTranslations("blog");

  return (
    <section id="blog" className="py-24 md:py-32 w-full border-t border-border">
      <div className="container">
        <SectionHeading
          title={t("title")}
          description={t("description")}
        />

        <ul
          className={`grid grid-cols-1 gap-6 md:gap-8 ${posts.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
        >
          {posts.map((post) => (
            <li key={post.id}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Link href={`/${locale}/blog`} className="hv-link">
            {t("cta")}
            <HiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
