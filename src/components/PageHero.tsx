import Link from "next/link";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: { label: string; href?: string }[];
};

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden hero-mesh text-sand">
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />
      <div className="section-shell relative py-10 sm:py-16 lg:py-24">
        {crumbs?.length ? (
          <nav
            aria-label="Fil d’Ariane"
            className="mb-4 text-xs text-white/60 sm:mb-6"
          >
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {crumbs.map((crumb, i) => {
                const isLast = i === crumbs.length - 1;
                return (
                  <li
                    key={`${crumb.label}-${i}`}
                    className="flex min-w-0 items-center gap-2"
                  >
                    {i > 0 ? (
                      <span aria-hidden className="text-white/35">
                        /
                      </span>
                    ) : null}
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="underline-offset-4 transition-colors hover:text-white hover:underline"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className="max-w-[16rem] truncate py-0.5 leading-normal text-white/90 sm:max-w-none"
                      >
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}
        {eyebrow ? <p className="eyebrow eyebrow--light">{eyebrow}</p> : null}
        <h1 className="banner-title font-display mt-3 max-w-4xl text-[clamp(1.7rem,1.2rem+2.6vw,3.4rem)] font-bold leading-[1.18] text-white sm:mt-4">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-white/80 sm:mt-6 sm:text-lg">
            {description}
          </p>
        ) : null}
        <div className="draw-line mt-6 h-1 w-16 bg-crimson sm:mt-9 sm:w-24" />
      </div>
    </section>
  );
}
