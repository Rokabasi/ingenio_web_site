import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { DomainCard, DomainCtaCard, DomainGrid } from "@/components/Content";
import { MediaFrame } from "@/components/Media";
import { domains } from "@/data/domains";
import {
  aboutApproach,
  aboutIntro,
  aboutObjective,
  mission,
  site,
  values,
  vision,
} from "@/data/site";

const stats = [
  { label: "Année de création", value: String(site.founded) },
  { label: "Domaines d’expertise", value: "7+" },
  { label: "Approche", value: "Intégrée" },
  { label: "Territoire", value: "RDC & Afrique" },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden text-white">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/hero-btp.jpg"
            alt=""
            fill
            preload
            className="object-cover object-[center_32%]"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-navy-deep/35" aria-hidden />
          <div
            className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy/60 to-navy-deep/20"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-transparent to-navy-deep/40"
            aria-hidden
          />
        </div>

        <div className="section-shell flex min-h-[calc(100svh-4.5rem)] flex-col justify-center pb-24 pt-14 sm:min-h-[86svh] sm:pb-32 sm:pt-20 lg:min-h-[82vh] lg:pb-36">
          <div className="max-w-3xl">
            <p className="eyebrow eyebrow--light">
              République Démocratique du Congo · Depuis {site.founded}
            </p>
            <h1 className="banner-title font-display mt-5 text-[clamp(2.25rem,1.4rem+4.2vw,4.5rem)] font-extrabold leading-[1.02] tracking-tight text-white">
              INGENIO
              <span className="mt-2 block text-[clamp(0.95rem,0.7rem+1.4vw,2.1rem)] font-semibold uppercase leading-tight tracking-[0.16em] text-white/90">
                Consulting SARL
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg font-medium leading-snug text-white sm:mt-8 sm:text-2xl">
              {site.slogan}
            </p>
            <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-white/75 sm:mt-4 sm:text-base">
              Conseil, ingénierie et accompagnement technique pour des projets
              durables en infrastructures, environnement, énergie et formation.
            </p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row">
              <Link href="#domaines" className="btn btn-accent">
                Nos domaines
              </Link>
              <Link href="/contact/devis" className="btn btn-ghost-light">
                Demander un devis
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Chiffres clés — carte flottante qui chevauche le hero */}
      <section className="relative z-10">
        <div className="section-shell -mt-14 sm:-mt-20">
          <dl className="card grid grid-cols-2 overflow-hidden shadow-(--shadow-lg) lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col-reverse px-4 py-5 sm:px-7 sm:py-7 ${
                  i % 2 === 1 ? "border-l border-(--line)" : ""
                } ${i >= 2 ? "border-t border-(--line) lg:border-t-0" : ""} ${
                  i === 2 ? "lg:border-l" : ""
                }`}
              >
                <dt className="mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-stone sm:text-xs">
                  {stat.label}
                </dt>
                <dd className="font-display text-xl font-bold text-navy sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-shell section-pad">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow">Qui sommes-nous</p>
            <h2 className="section-title">
              Une ingénierie pluridisciplinaire au service des territoires
            </h2>
            <span className="accent-bar mt-6" aria-hidden />
          </div>
          <div className="lead space-y-4 sm:space-y-5">
            <p>{aboutIntro}</p>
            <p>{aboutObjective}</p>
            <Link href="/entreprise" className="link-arrow">
              Découvrir l’entreprise
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-(--line) bg-sand/50">
        <div className="section-shell section-pad grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Photo portrait : cadrage paysage sur mobile (visages en haut), portrait sur desktop */}
          <MediaFrame
            src="/images/entreprises.jpeg"
            alt="Équipe et projets d’ingénierie Ingenio Consulting"
            className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5]"
            imageClassName="object-[center_30%] lg:object-center"
            sizes="(max-width: 1024px) 100vw, 520px"
            accent
            shade
          />
          <div className="min-w-0">
            <p className="eyebrow">Notre approche</p>
            <h2 className="section-title">
              Des projets concrets, une expertise terrain
            </h2>
            <p className="lead mt-5">{aboutApproach}</p>
            <p className="mt-4 text-base leading-relaxed text-stone">
              BTP, environnement, énergie, assainissement, géomatique, HSE et
              formation : nous mobilisons les bonnes compétences pour chaque
              enjeu.
            </p>
            <Link href="/expertise" className="btn btn-primary mt-8">
              Découvrir l’expertise
            </Link>
          </div>
        </div>
      </section>

      <section id="domaines" className="scroll-mt-24">
        <div className="section-shell section-pad">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Expertise</p>
              <h2 className="section-title">Nos domaines d’intervention</h2>
            </div>
            <Link href="/expertise" className="link-arrow shrink-0">
              Voir l’expertise
            </Link>
          </div>
          <div className="mt-8 sm:mt-10">
            <DomainGrid>
              {domains.map((domain, index) => (
                <DomainCard
                  key={domain.slug}
                  href={`/domaines/${domain.slug}`}
                  eyebrow={domain.eyebrow}
                  title={domain.shortTitle}
                  summary={domain.summary}
                  index={index}
                />
              ))}
              <DomainCtaCard />
            </DomainGrid>
          </div>
        </div>
      </section>

      <section className="border-t border-(--line) bg-white/60">
        <div className="section-shell section-pad grid gap-5 sm:gap-6 lg:grid-cols-2">
          <article className="relative flex flex-col overflow-hidden rounded-(--radius) p-7 text-sand shadow-(--shadow-lg) hero-mesh sm:p-10">
            <div
              className="pointer-events-none absolute inset-0 grid-overlay opacity-30"
              aria-hidden
            />
            <p className="eyebrow eyebrow--light relative">Vision</p>
            <p className="font-display relative mt-5 text-lg font-semibold leading-snug text-white sm:text-2xl">
              {vision}
            </p>
          </article>
          <article className="card flex flex-col p-7 sm:p-10">
            <p className="eyebrow">Mission</p>
            <p className="lead mt-5 flex-1">{mission}</p>
            <Link href="/entreprise#vision-mission" className="link-arrow mt-6">
              Vision, mission & valeurs
            </Link>
          </article>
        </div>
      </section>

      <section className="bg-sand/60">
        <div className="section-shell section-pad">
          <p className="eyebrow">Culture d’entreprise</p>
          <h2 className="section-title">Nos valeurs</h2>
          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {values.map((value, index) => (
              <div key={value.title} className="card p-6 sm:p-7">
                <span className="font-display text-sm font-bold tabular-nums text-crimson">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="card-title mt-2">{value.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell section-pad">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div>
            <p className="eyebrow">Ingenio Academia</p>
            <h2 className="section-title">
              Former pour renforcer les compétences
            </h2>
            <p className="lead mt-5 max-w-2xl">
              Formations professionnelles, stages, certification et vérification
              numérique des attestations : le pôle Academia développe les
              compétences techniques et professionnelles.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/academia" className="btn btn-primary">
                Découvrir Academia
              </Link>
              <Link href="/academia/verification" className="btn btn-outline">
                Vérifier un certificat
              </Link>
            </div>
          </div>
          <Link
            href="/academia/verification"
            className="group relative overflow-hidden rounded-(--radius) bg-navy-deep p-7 text-sand shadow-(--shadow-lg) sm:p-9"
          >
            <div className="absolute inset-0 opacity-50 hero-mesh" aria-hidden />
            <div className="relative">
              <span
                className="inline-flex h-14 w-14 items-center justify-center rounded-(--radius) border border-white/20 bg-white/10 font-display text-xl font-bold text-crimson-soft"
                aria-hidden
              >
                QR
              </span>
              <p className="font-display mt-5 text-lg font-semibold text-white">
                Vérification numérique
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Authentifiez les certificats et attestations délivrés par
                Ingenio Academia via un système de vérification numérique.
              </p>
              <span className="link-arrow link-arrow--light mt-4">
                Vérifier
              </span>
            </div>
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
