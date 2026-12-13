import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { MediaFrame } from "@/components/Media";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Ingenio Academia",
  description:
    "Formations professionnelles, stages encadrés et certificats : le pôle formation d’Ingenio Consulting.",
};

const audiences = [
  "Étudiants",
  "Professionnels",
  "Entreprises",
  "Institutions",
];

const topics = [
  "Environnement",
  "HSE / QHSE",
  "SIG & cartographie",
  "BTP & génie civil",
  "Énergies renouvelables",
  "Assainissement & déchets",
  "Gestion de projets",
  "Développement durable",
  "Outils numériques",
  "Intelligence artificielle appliquée",
];

/** Photos réelles des activités Academia, cadrées sur les personnes. */
const programmes = [
  {
    eyebrow: "Formations",
    title: "Des parcours professionnels concrets",
    text: "Formations, ateliers pratiques, séminaires et webinaires pour renforcer les compétences techniques et managériales.",
    href: "/academia/formations",
    cta: "Voir les formations",
    image: "/images/academia-cours.jpeg",
    alt: "Participants en séance de formation Ingenio Academia",
    position: "object-[center_62%]",
  },
  {
    eyebrow: "Stages",
    title: "Apprendre au contact des projets",
    text: "Accueil et encadrement de stagiaires académiques et professionnels, avec une mise en pratique directement sur le terrain.",
    href: "/academia/stages",
    cta: "Découvrir les stages",
    image: "/images/stage.jpeg",
    alt: "Stagiaires en visite de chantier",
    position: "object-[center_60%]",
  },
  {
    eyebrow: "Formateurs",
    title: "Une pédagogie portée par l’expertise",
    text: "Des ingénieurs et consultants en activité qui transmettent leur pratique du BTP, de l’environnement, du HSE, du SIG et de l’énergie.",
    href: "/academia/formateurs",
    cta: "Rencontrer les formateurs",
    image: "/images/formateur.jpeg",
    alt: "Équipe de formateurs Ingenio Academia",
    position: "object-[center_35%]",
  },
  {
    eyebrow: "Certificats",
    title: "Des compétences reconnues",
    text: "À l’issue de chaque parcours validé, les participants reçoivent une attestation ou un certificat Ingenio Academia.",
    href: "/academia/certificats",
    cta: "En savoir plus",
    image: "/images/academia-certificats.jpeg",
    alt: "Lauréats présentant leurs certificats Ingenio Academia",
    position: "object-[center_45%]",
  },
];

export default function AcademiaPage() {
  return (
    <>
      <PageHero
        eyebrow="Formation"
        title="Ingenio Academia"
        description="Pôle de formation, de renforcement des capacités et de développement des compétences d’Ingenio Consulting."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Ingenio Academia" },
        ]}
      />

      {/* Intro : promesse + publics, photo de promotion */}
      <section className="section-shell section-pad">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="min-w-0">
            <p className="eyebrow">Notre approche</p>
            <h2 className="section-title">
              Des compétences utiles, dès le premier jour sur le terrain
            </h2>
            <p className="lead mt-5">
              Ingenio Academia propose des formations, des stages et des
              programmes de perfectionnement conçus par des praticiens, pour
              des besoins réels de projets.
            </p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-stone">
              Pour qui ?
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {audiences.map((audience) => (
                <li
                  key={audience}
                  className="rounded-full border border-(--line) bg-white px-4 py-2 text-sm font-medium text-ink"
                >
                  {audience}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/academia/inscription" className="btn btn-primary">
                S’inscrire
              </Link>
              <Link href="/academia/calendrier" className="btn btn-outline">
                Voir le calendrier
              </Link>
            </div>
          </div>
          <MediaFrame
            src="/images/academia-promotion.jpeg"
            alt="Promotion de participants Ingenio Academia"
            className="aspect-[3/2]"
            imageClassName="object-[center_55%]"
            sizes="(max-width: 1024px) 100vw, 640px"
            priority
            accent
          />
        </div>
      </section>

      {/* Programmes : 4 cartes homogènes (même ratio photo, même structure) */}
      <section className="border-y border-(--line) bg-white/60">
        <div className="section-shell section-pad">
          <div className="max-w-2xl">
            <p className="eyebrow">Nos programmes</p>
            <h2 className="section-title">Former, accompagner, certifier</h2>
          </div>
          <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
            {programmes.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="card card-hover group flex flex-col overflow-hidden"
              >
                <MediaFrame
                  src={item.image}
                  alt={item.alt}
                  className="aspect-[4/3] rounded-none shadow-none"
                  imageClassName={item.position}
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 300px"
                  zoom
                />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="eyebrow eyebrow--plain">{item.eyebrow}</p>
                  <h3 className="card-title mt-2">{item.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone">
                    {item.text}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 border-t border-(--line) pt-4 text-xs font-bold uppercase tracking-[0.14em] text-navy transition-colors group-hover:text-crimson">
                    {item.cta}
                    <span
                      className="transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Thématiques */}
      <section className="section-shell section-pad">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <p className="eyebrow">Thématiques</p>
            <h2 className="section-title">Dix domaines de formation</h2>
            <p className="lead mt-4">
              Des contenus alignés sur les métiers d’Ingenio Consulting, du
              chantier aux outils numériques.
            </p>
            <ul className="mt-7 grid gap-x-8 border-t border-navy/15 sm:grid-cols-2">
              {topics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-center gap-3 border-b border-navy/15 py-3 text-[0.95rem] font-medium text-ink"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-green"
                    aria-hidden
                  />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
          <MediaFrame
            src="/images/academia-labo.jpeg"
            alt="Formation pratique sur poste informatique"
            className="aspect-[4/3]"
            imageClassName="object-[center_40%]"
            sizes="(max-width: 1024px) 100vw, 560px"
            accent
          />
        </div>
      </section>

      <CtaBand
        title="Rejoindre une formation"
        text="Inscrivez-vous à une prochaine session ou contactez-nous pour un programme sur mesure pour votre organisation."
        primaryHref="/academia/inscription"
        primaryLabel="S’inscrire"
        secondaryHref="/academia/calendrier"
        secondaryLabel="Voir le calendrier"
      />
    </>
  );
}
