import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { ContentProse, ServiceList } from "@/components/Content";
import { PageHero } from "@/components/PageHero";
import { domains, getDomain } from "@/data/domains";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return domains.map((domain) => ({ slug: domain.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const domain = getDomain(slug);
  if (!domain) return { title: "Domaine" };
  return {
    title: domain.shortTitle,
    description: domain.summary,
  };
}

export default async function DomainPage({ params }: Props) {
  const { slug } = await params;
  const domain = getDomain(slug);
  if (!domain) notFound();

  return (
    <>
      <PageHero
        eyebrow={domain.eyebrow}
        title={domain.title}
        description={domain.summary}
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Expertise", href: "/expertise" },
          { label: domain.shortTitle },
        ]}
      />
      <section className="section-pad section-shell">
        <div className="min-w-0 max-w-4xl">
          <ContentProse>
            {domain.description.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </ContentProse>

          <p className="eyebrow mt-12 sm:mt-14">Interventions</p>
          <h2 className="section-title">Nos interventions</h2>
          <ServiceList items={domain.highlights} />

          {domain.services.length > 0 ? (
            <div className="mt-12 sm:mt-14">
              <p className="eyebrow">Offre</p>
              <h2 className="section-title">Prestations</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {domain.services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/domaines/${domain.slug}/${service.slug}`}
                    className="card card-hover group flex flex-col p-5 sm:p-6"
                  >
                    <div className="flex-1">
                      <h3 className="card-title transition-colors group-hover:text-navy-mid">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-stone">{service.summary}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-navy transition-colors group-hover:text-crimson">
                      Voir la prestation
                      <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
          </div>
      </section>
      <CtaBand />
    </>
  );
}
