import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { MediaFrame } from "@/components/Media";
import { PageHero } from "@/components/PageHero";
import { domains } from "@/data/domains";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Expertise et domaines",
  description: `Domaines d’expertise et projets réalisés — ${site.slogan}`,
};

/**
 * Visuels par domaine. `portrait` = photo verticale (ratio 3:4) :
 * cadrage paysage sur mobile/tablette (point focal sur les visages),
 * cadre vertical sur desktop pour ne pas mutiler la photo.
 */
const domainImages: Record<
  string,
  { src: string; position: string; portrait?: boolean }
> = {
  "btp-genie-civil": {
    src: "/images/hero-btp.jpg",
    position: "object-[center_40%]",
  },
  environnement: {
    src: "/images/env.jpeg",
    position: "object-[center_40%]",
    portrait: true,
  },
  assainissement: {
    src: "/images/ass.jpeg",
    position: "object-[center_18%]",
    portrait: true,
  },
  "sig-cartographie": {
    src: "/images/sig.jpeg",
    position: "object-[center_40%]",
  },
  "hse-qhse": {
    src: "/images/qhse.jpeg",
    position: "object-[center_45%]",
    portrait: true,
  },
};

const HIDDEN_DOMAIN_SLUGS = new Set(["conseil-etudes", "energies"]);

const visibleDomains = domains.filter(
  (domain) => !HIDDEN_DOMAIN_SLUGS.has(domain.slug),
);

function getDomainPreview(domain: (typeof domains)[number]) {
  const intro = domain.description[0] ?? domain.summary;
  const shortIntro =
    intro.length > 180 ? `${intro.slice(0, 177).trimEnd()}…` : intro;

  const items =
    domain.services.length > 0
      ? domain.services.map((s) => s.title)
      : domain.highlights;

  return {
    intro: shortIntro,
    items: items.slice(0, 6),
    moreCount: Math.max(0, items.length - 6),
  };
}

const projects = [
  {
    title: "Études d’infrastructures et suivi de travaux",
    domain: "BTP & Génie civil",
    text: "Accompagnement technique de projets d’ouvrages, de bâtiments et d’aménagements.",
    image: "/images/hero-btp.jpg",
    position: "object-[center_40%]",
  },
  {
    title: "Évaluations environnementales et sociales",
    domain: "Cabinet environnemental",
    text: "Réalisation d’EIES, EES, NIE et élaboration de PGES pour sécuriser les projets.",
    image: "/images/env.jpeg",
    position: "object-[center_40%]",
  },
  {
    title: "Assainissement et solutions sanitaires",
    domain: "Assainissement",
    text: "Conception d’ouvrages, fosses biofiltres et gestion des boues de vidange.",
    image: "/images/ass.jpeg",
    position: "object-[center_18%]",
  },
  {
    title: "Cartographie et analyse territoriale",
    domain: "SIG & Cartographie",
    text: "Production de données géospatiales au service de la planification et du suivi.",
    image: "/images/sig.jpeg",
    position: "object-center",
  },
];

function DomainMedia({
  src,
  alt,
  position,
  portrait = false,
}: {
  src: string;
  alt: string;
  position: string;
  portrait?: boolean;
}) {
  return (
    <MediaFrame
      src={src}
      alt={alt}
      className={
        portrait
          ? "aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] lg:max-h-[38rem]"
          : "aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]"
      }
      imageClassName={position}
      sizes="(max-width: 1024px) 100vw, 600px"
      accent
    />
  );
}

function DomainContent({
  domain,
  index,
}: {
  domain: (typeof domains)[number];
  index: number;
}) {
  const preview = getDomainPreview(domain);
  const number = String(index + 1).padStart(2, "0");

  return (
    <div className="relative flex min-h-full min-w-0 flex-col justify-center pl-0 sm:pl-1">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-3xl font-bold tabular-nums text-navy/20 sm:text-4xl">
          {number}
        </span>
        <p className="eyebrow eyebrow--plain">
          {domain.eyebrow}
        </p>
      </div>

      <h3 className="section-title mt-2 sm:mt-3">
        {domain.shortTitle}
      </h3>

      <div
        className="mt-4 h-0.5 w-14 origin-left bg-crimson sm:mt-5 sm:w-16"
        aria-hidden
      />

      <p className="lead mt-4 max-w-xl font-medium text-ink/90 sm:mt-5">
        {domain.summary}
      </p>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone sm:text-[0.95rem]">
        {preview.intro}
      </p>

      <div className="mt-7 sm:mt-8">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-crimson sm:text-xs">
          Prestations clés
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 sm:gap-2.5">
          {preview.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 rounded-(--radius) border border-(--line) bg-white/80 px-3.5 py-2.5 text-sm leading-snug text-ink"
            >
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-green"
                aria-hidden
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {preview.moreCount > 0 ? (
          <p className="mt-3 text-xs font-medium text-stone sm:text-sm">
            +{preview.moreCount} autres prestations sur demande
          </p>
        ) : null}
      </div>
    </div>
  );
}

export default function ExpertisePage() {
  return (
    <>
      <PageHero
        eyebrow="Expertise"
        title="Expertise et domaines"
        description="Une vue d’ensemble claire de nos métiers, prestations et typologies de projets."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Expertise et domaines" },
        ]}
      />

      <section className="relative overflow-hidden border-b border-(--line) bg-gradient-to-b from-white/80 to-mist">
        <div
          className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-navy/[0.04] blur-3xl"
          aria-hidden
        />
        <div className="section-shell section-pad relative">
          <p className="eyebrow">Nos domaines</p>
          <h2 className="section-title max-w-2xl">
            Une offre structurée par métier
          </h2>
          <p className="lead mt-4 max-w-2xl">
            Cinq domaines complémentaires pour identifier rapidement l’expertise
            adaptée à votre projet.
          </p>

          <nav
            aria-label="Aller à un domaine"
            className="-mx-4 mt-8 flex gap-2 overflow-x-auto border-t border-(--line) px-4 pb-1 pt-6 [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            {visibleDomains.map((domain, index) => (
              <a
                key={domain.slug}
                href={`#${domain.slug}`}
                className="group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-(--line) bg-white px-4 py-2 text-sm text-ink shadow-(--shadow-sm) transition-colors hover:border-navy/40 hover:text-navy"
              >
                <span className="font-display text-xs font-bold tabular-nums text-navy/30 group-hover:text-crimson">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-medium">{domain.shortTitle}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {visibleDomains.map((domain, index) => {
        const imageLeft = index % 2 === 0;
        const image = domainImages[domain.slug] ?? {
          src: "/images/entreprise.jpg",
          position: "object-center",
        };
        const isLast = index === visibleDomains.length - 1;

        return (
          <article
            key={domain.slug}
            id={domain.slug}
            className={`scroll-mt-28 ${
              imageLeft
                ? "bg-white/70"
                : "bg-gradient-to-br from-sand/70 via-mist to-sand/40"
            } ${isLast ? "" : "border-b border-(--line)"}`}
          >
            <div className="section-shell section-pad">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-20">
                <div
                  className={`min-w-0 ${imageLeft ? "lg:order-1" : "lg:order-2"}`}
                >
                  <DomainMedia
                    src={image.src}
                    alt={domain.shortTitle}
                    position={image.position}
                    portrait={image.portrait}
                  />
                </div>
                <div
                  className={`min-w-0 ${imageLeft ? "lg:order-2" : "lg:order-1"}`}
                >
                  <DomainContent domain={domain} index={index} />
                </div>
              </div>
            </div>
          </article>
        );
      })}

      <section className="border-y border-(--line) bg-navy text-white">
        <div className="section-shell section-pad">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow eyebrow--light">Réalisations</p>
              <h2 className="section-title text-white">
                Projets réalisés
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                Une sélection de typologies d’interventions menées par Ingenio
                Consulting.
              </p>
            </div>
            <div
              className="hidden h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent sm:mx-10 sm:mb-3 sm:block"
              aria-hidden
            />
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="group flex flex-col overflow-hidden rounded-(--radius) border border-white/10 bg-white/[0.04] transition-colors hover:border-white/25 hover:bg-white/[0.07]"
              >
                <MediaFrame
                  src={project.image}
                  alt={project.title}
                  className="aspect-[4/3] rounded-none shadow-none"
                  imageClassName={project.position}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                  accent
                  zoom
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-crimson-soft">
                    {String(index + 1).padStart(2, "0")} · {project.domain}
                  </p>
                  <h3 className="banner-title font-display mt-2 text-base font-semibold leading-snug text-white sm:text-lg">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {project.text}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 border-t border-white/10 pt-6 text-sm text-white/65">
            Pour une référence proche de votre besoin,{" "}
            <Link
              href="/contact"
              className="font-semibold text-white underline decoration-crimson underline-offset-4 transition hover:text-crimson-soft"
            >
              contactez-nous
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
