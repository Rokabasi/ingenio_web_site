import Link from "next/link";

export function ContentProse({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`max-w-[68ch] space-y-4 text-base leading-[1.75] text-ink/85 sm:space-y-5 sm:text-[1.0625rem] ${className}`}
    >
      {children}
    </div>
  );
}

export function ServiceList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 rounded-(--radius) border border-(--line) bg-white px-4 py-3.5 text-[0.95rem] leading-snug text-ink/90 shadow-(--shadow-sm)"
        >
          <span
            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-green"
            aria-hidden
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function DomainCard({
  href,
  eyebrow,
  title,
  summary,
  index,
}: {
  href: string;
  eyebrow: string;
  title: string;
  summary: string;
  index?: number;
}) {
  return (
    <Link
      href={href}
      className="card card-hover group flex h-full flex-col p-6 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <p className="eyebrow eyebrow--plain">{eyebrow}</p>
        {typeof index === "number" ? (
          <span
            className="font-display text-2xl font-bold tabular-nums leading-none text-navy/15 transition-colors group-hover:text-crimson/40"
            aria-hidden
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        ) : null}
      </div>
      <h3 className="card-title mt-3 transition-colors group-hover:text-navy-mid sm:text-[1.35rem]">
        {title}
      </h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone sm:text-[0.95rem]">
        {summary}
      </p>
      <span className="mt-6 inline-flex items-center gap-2 border-t border-(--line) pt-4 text-xs font-bold uppercase tracking-[0.14em] text-navy transition-colors group-hover:text-crimson">
        Découvrir
        <span
          className="transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        >
          →
        </span>
      </span>
    </Link>
  );
}

/**
 * Valeurs : liste éditoriale numérotée (filets, pas de cartes) pour se
 * distinguer visuellement des grilles de domaines.
 */
export function ValuesList({
  items,
  className = "sm:grid-cols-2",
  titleAs: Title = "h3",
}: {
  items: readonly { title: string; text: string }[];
  className?: string;
  /** Niveau de titre selon la hiérarchie de la page hôte. */
  titleAs?: "h3" | "h4";
}) {
  return (
    <ol className={`grid gap-x-10 border-t border-navy/15 ${className}`}>
      {items.map((value, index) => (
        <li
          key={value.title}
          className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 border-b border-navy/15 py-5 sm:py-6"
        >
          <span
            className="font-display pt-1.5 text-sm font-bold tabular-nums text-crimson"
            aria-hidden
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <Title className="font-display text-lg font-semibold text-ink sm:text-xl">
              {value.title}
            </Title>
            <p className="mt-1 text-[0.95rem] leading-relaxed text-stone">
              {value.text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Carte de fin de grille (fond navy) : complète la grille et oriente vers l’expertise. */
export function DomainCtaCard({
  href = "/expertise",
  title = "Toute notre expertise",
  text = "Prestations, méthodes et typologies de projets, domaine par domaine.",
}: {
  href?: string;
  title?: string;
  text?: string;
}) {
  return (
    <Link
      href={href}
      className="card card-hover group relative flex h-full flex-col overflow-hidden border-navy p-6 text-white hero-mesh sm:p-7"
    >
      <p className="eyebrow eyebrow--light eyebrow--plain">Expertise</p>
      <h3 className="card-title mt-3 text-white sm:text-[1.35rem]">{title}</h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-white/75 sm:text-[0.95rem]">
        {text}
      </p>
      <span className="mt-6 inline-flex items-center gap-2 border-t border-white/15 pt-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors group-hover:text-crimson-soft">
        Voir l’expertise
        <span
          className="transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        >
          →
        </span>
      </span>
    </Link>
  );
}

/** Grille responsive de cartes domaines : 1 → 2 → 4 colonnes (7 domaines + carte CTA). */
export function DomainGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      {children}
    </div>
  );
}
