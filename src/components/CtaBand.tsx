import Link from "next/link";

type CtaBandProps = {
  title?: string;
  text?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function CtaBand({
  title = "Parlons de votre projet",
  text = "Études, ingénierie, environnement, énergie ou formation : notre équipe vous accompagne avec une approche intégrée.",
  primaryHref = "/contact/devis",
  primaryLabel = "Demander un devis",
  secondaryHref = "/contact",
  secondaryLabel = "Nous contacter",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden hero-mesh text-sand">
      <div
        className="pointer-events-none absolute inset-0 grid-overlay opacity-30"
        aria-hidden
      />
      <div className="section-shell relative flex flex-col gap-7 py-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:py-20">
        <div className="min-w-0 max-w-2xl">
          <span className="accent-bar" aria-hidden />
          <h2 className="font-display mt-5 text-[clamp(1.4rem,1.05rem+1.6vw,2.5rem)] font-bold leading-[1.15] text-white">
            {title}
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-white/75 sm:mt-4 sm:text-base">
            {text}
          </p>
        </div>
        <div className="flex w-full min-w-0 flex-col gap-3 sm:w-auto sm:shrink-0 sm:flex-row">
          <Link href={primaryHref} className="btn btn-accent">
            {primaryLabel}
          </Link>
          <Link href={secondaryHref} className="btn btn-ghost-light">
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
