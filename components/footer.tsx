import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiLinkedin } from "react-icons/si";
import { useTranslations } from "next-intl";

const footerLinks: { key: string; href: string; label?: string }[] = [
  { key: "services", href: "/#services" },
  { key: "about", href: "/#about" },
  { key: "portfolio", href: "/#portfolio", label: "Portfolio" },
  { key: "blog", href: "/blog", label: "Blog" },
  { key: "contact", href: "/#contact" },
];

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="w-full border-t bg-card/50">
      <div className="container px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2">
              <Image src="/denkilab-logo.webp" width={32} height={32} className="size-8" alt="DenkiLab logo" />
              <span className="font-heading font-bold text-xl">DenkiLab</span>
            </div>
            <p className="text-muted-foreground max-w-xs">
              {t("description")}
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="LinkedIn">
                  <SiLinkedin className="size-5" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-medium text-lg">{t("links.title")}</h3>
            <nav className="flex flex-col space-y-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label ?? t(`links.${link.key}`)}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} DenkiLab. {t("copyright")}
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("privacy")}
            </Link>
            <Link
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
