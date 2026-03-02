"use client";

import Link from "next/link";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";

const APPS_WITH_POLICIES = ["zyme", "outbin"];

export default function PortfolioPrivacyLink() {
  const pathname = usePathname();
  const locale = useLocale();
  const match = pathname.match(/^\/portfolio\/([^/]+)$/);

  if (!match) return null;

  const slug = match[1];
  if (!APPS_WITH_POLICIES.includes(slug)) return null;

  return (
    <Link
      href={`/${locale}/privacy/${slug}`}
      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
    >
      Privacy Policy
    </Link>
  );
}
