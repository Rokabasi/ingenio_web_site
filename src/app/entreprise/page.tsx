import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import {
  ContentProse,
  DomainCard,
  DomainCtaCard,
  DomainGrid,
} from "@/components/Content";
import { MediaBand, MediaFrame } from "@/components/Media";
import { PageHero } from "@/components/PageHero";
import { domains } from "@/data/domains";
import {
  aboutApproach,
  aboutIntro,
  aboutObjective,
  ambition,
  mission,
  site,
  values,
  vision,
} from "@/data/site";

export const metadata: Metadata = {
  title: "L'entreprise",
  description: site.slogan,
};

const profiles = [
  "Ingénieurs en génie civil et BTP",
  "Environnementalistes",
  "Spécialistes HSE / QHSE",
  "Experts en géomatique et cartographie",
  "Spécialistes des énergies renouvelables",
  "Techniciens et chefs de projet",
  "Formateurs et consultants",
];

const partnerTypes = [
  {
    title: "Institutions & bailleurs",
    text: "Accompagnement de projets publics et de programmes de développement nécessitant rigueur technique et conformité.",
  },
  {
    title: "Entreprises & promoteurs",
    text: "Appui aux maîtres d’ouvrage et opérateurs privés sur les études, le suivi et l’intégration environnementale.",
  },
  {
    title: "Organisations & ONG",
    text: "Collaboration sur des missions territoriales, sanitaires, énergétiques ou de renforcement des capacités.",
  },
  {
    title: "Experts & partenaires techniques",
    text: "Mobilisation de compétences complémentaires pour constituer des équipes adaptées à chaque projet.",
  },
];

export default function EntreprisePage() {
  return (
    <>
      <PageHero
        eyebrow="L’entreprise"
        title="Ingenio Consulting SARL"
        description={site.slogan}
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "L’entreprise" },
        ]}
      />

      <section id="a-propos" className="section-shell section-pad scroll-mt-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="eyebrow">À propos</p>
            <h2 className="section-title">
              Une société congolaise d’ingénierie et de conseil
            </h2>
            <ContentProse className="mt-6">
              <p>{aboutIntro}</p>
              <p>{aboutApproach}</p>
              <p>{aboutObjective}</p>
            </ContentProse>
          </div>
          <MediaFrame
            src="/images/entreprisesss.jpeg"
            alt="Ingenio Consulting — équipe et conseil"
            className="aspect-[4/3]"
            sizes="(max-width: 1024px) 100vw, 600px"
            accent
          />
        </div>
      </section>

      <div className="section-shell">
        <MediaBand
          src="/images/environnement.jpg"
          alt="Environnement et développement durable"
          imageClassName="object-[center_55%]"
        />
      </div>

      <section
        id="vision-mission"
        className="mt-12 scroll-mt-24 border-y border-(--line) bg-white/40 sm:mt-16 lg:mt-20"
      >
        <div className="section-shell section-pad">
          <p className="eyebrow">Vision & Mission</p>
          <h2 className="section-title">
            Ce qui guide nos interventions
          </h2>
          <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-2">
            <article className="relative overflow-hidden rounded-(--radius) p-7 text-sand shadow-(--shadow-lg) hero-mesh sm:p-10">
              <h3 className="font-display text-2xl font-bold text-white">
                Notre vision
              </h3>
              <p className="mt-5 leading-relaxed text-white/85">{vision}</p>
            </article>
            <article className="card p-7 sm:p-10">
              <h3 className="font-display text-2xl font-bold text-ink">
                Notre mission
              </h3>
              <p className="mt-5 leading-relaxed text-ink/85">{mission}</p>
            </article>
          </div>
          <div className="mt-12 max-w-3xl">
            <h3 className="font-display text-2xl font-bold text-ink">
              Notre ambition
            </h3>
            <ContentProse className="mt-4">
              <p>{ambition}</p>
            </ContentProse>
          </div>
          <div className="mt-14">
            <h3 className="font-display text-2xl font-bold text-ink">
              Nos valeurs
            </h3>
            <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {values.map((value) => (
                <div key={value.title} className="card border-t-2 border-t-crimson p-6">
                  <h4 className="card-title">
                    {value.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-stone">
                    {value.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="domaines" className="section-shell section-pad scroll-mt-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">Domaines d’intervention</p>
            <h2 className="section-title">
              Une offre intégrée
            </h2>
            <p className="mt-4 max-w-2xl text-ink/80">
              Nos expertises couvrent le BTP, l’environnement, l’énergie,
              l’assainissement, la géomatique, le HSE et le conseil.
            </p>
            <Link href="/expertise" className="link-arrow mt-4">
              Détail de l’expertise
            </Link>
          </div>
          {/* Photo portrait : point focal sur l’écran (logo Ingenio) */}
          <MediaFrame
            src="/images/ingenio.jpeg"
            alt="Ingénieur Ingenio Consulting au travail"
            className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[5/4]"
            imageClassName="object-[center_52%]"
            sizes="(max-width: 1024px) 100vw, 520px"
            accent
          />
        </div>
        <div className="mt-10 sm:mt-12">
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
      </section>

      <section id="organisation" className="scroll-mt-24 border-y border-(--line) bg-sand/50">
        <div className="section-shell section-pad">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <MediaFrame
                src="/images/hero-btp.jpg"
                alt="Organisation projets et chantiers"
                className="mb-8 aspect-[16/10]"
                imageClassName="object-[center_40%]"
                sizes="(max-width: 1024px) 100vw, 600px"
                accent
              />
              <p className="eyebrow">Organisation</p>
              <h2 className="section-title">
                Une équipe structurée autour des projets
              </h2>
              <ContentProse className="mt-6">
                <p>
                  Notre organisation repose sur la pluridisciplinarité et le
                  travail collaboratif. Selon la nature et la complexité de
                  chaque projet, nous constituons des équipes adaptées.
                </p>
              </ContentProse>
            </div>
            <div>
              <p className="eyebrow">Nos experts</p>
              <h2 className="section-title">
                Une équipe pluridisciplinaire
              </h2>
              <ul className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2">
                {profiles.map((profile) => (
                  <li
                    key={profile}
                    className="flex items-center rounded-(--radius) border border-(--line) border-l-[3px] border-l-crimson bg-white px-4 py-3.5 text-sm font-medium text-ink shadow-(--shadow-sm)"
                  >
                    {profile}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="partenaires" className="section-shell section-pad scroll-mt-24">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <MediaFrame
              src="/images/projets.jpg"
              alt="Partenariats et projets collaboratifs"
              className="mb-8 aspect-[16/10]"
              sizes="(max-width: 1024px) 100vw, 600px"
              accent
            />
            <p className="eyebrow">Nos partenaires</p>
            <h2 className="section-title">
              Des alliances au service de projets durables
            </h2>
            <ContentProse className="mt-6">
              <p>
                Ingenio Consulting construit des collaborations durables avec
                des acteurs publics, privés et techniques pour livrer des
                solutions fiables et adaptées aux réalités locales.
              </p>
            </ContentProse>
            <Link
              href="/contact"
              className="btn btn-primary mt-8"
            >
              Devenir partenaire
            </Link>
          </div>
          <div className="grid content-start gap-4 sm:grid-cols-2 sm:gap-5">
            {partnerTypes.map((partner, index) => (
              <article
                key={partner.title}
                className="card card-hover p-6"
              >
                <p className="text-xs font-semibold text-crimson">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="card-title mt-3">
                  {partner.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">
                  {partner.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
