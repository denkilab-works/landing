import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { HiArrowRight } from "react-icons/hi2";
import { Button } from "@/components/ui/button";
import { GradientTitle } from "@/components/ui/gradient-title";
import { PostCard } from "@/components/content/post-card";
import { Reveal } from "@/components/ui/reveal";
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
    <section id="blog" className="py-20 md:py-28 w-full">
      <div className="container px-4 md:px-6">
        <SectionHeading
          title={<GradientTitle text={t("title")} />}
          description={t("description")}
        />

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {posts.map((post, index) => (
            <li key={post.id}>
              <Reveal index={index}>
                <PostCard post={post} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="flex justify-center mt-10">
          <Button asChild className="group">
            <Link href={`/${locale}/blog`}>
              {t("cta")}
              <HiArrowRight
                className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
