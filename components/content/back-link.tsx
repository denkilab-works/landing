import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi2";

type BackLinkProps = {
  readonly href: string;
  readonly label: string;
};

/**
 * Interface Adapters — link di ritorno in cima a una pagina di contenuto.
 *
 * Terza copia identica eliminata. L'etichetta arriva gia' tradotta dal
 * chiamante: prima era hardcoded in inglese ("Back to all posts", "Back to
 * portfolio", "Home") su un sito trilingue.
 */
export function BackLink({ href, label }: BackLinkProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
    >
      <HiArrowLeft className="h-4 w-4" aria-hidden="true" />
      {label}
    </Link>
  );
}
