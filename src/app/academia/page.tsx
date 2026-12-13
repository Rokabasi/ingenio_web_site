import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { MediaFrame } from "@/components/Media";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Ingenio Academia",
};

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

const sections = [
  {
    id: "formations",
    eyebrow: "Formations",
    title: "Des parcours professionnels concrets",
    text: "Formations professionnelles, ateliers pratiques, séminaires, conférences et webinaires pour renforcer les compétences techniques et managériales.",
    href: "/academia/formations",
    cta: "Voir les formations",
    image: "/images/formation.jpeg",
    alt: "Formations Ingenio Academia",
    imageClassName: "object-[center_60%]",
  },
  {
    id: "stages",
    eyebrow: "Stages",
    title: "Apprendre au contact des projets",
    text: "Accueil et encadrement des stagiaires académiques et professionnels, avec une mise en pratique directement utile au monde du travail.",
    href: "/academia/stages",
    cta: "Découvrir les stages",
    image: "/images/stage.jpeg",
    alt: "Stages Ingenio Academia",
    imageClassName: "object-[center_55%]",
  },
  {
    id: "formateurs",
    eyebrow: "Formateurs",
    title: "Une pédagogie portée par l’expertise",
    text: "Des formateurs issus de l’ingénierie, de l’environnement, du HSE, de la géomatique et de l’énergie, pour transmettre des compétences actionnables.",
    href: "/academia/formateurs",
    cta: "Rencontrer les formateurs",
    image: "/images/formateur.jpeg",
    alt: "Formateurs Ingenio Academia",
    imageClassName: "object-center",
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

      <section className="section-shell section-pad">
        <p className="eyebrow">Domaines de formation</p>
        <p className="lead mt-4 max-w-3xl">
          Ingenio Academia propose des formations, stages et programmes de
          perfectionnement destinés aux étudiants, professionnels, entreprises
          et institutions — avec un portail apprenant et une vérification
          numérique des certificats.
        </p>
        <ul className="mt-8 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 sm:mt-10 sm:gap-3 lg:grid-cols-5">
          {topics.map((topic) => (
            <li
              key={topic}
              className="flex items-center rounded-(--radius) border border-(--line) border-l-[3px] border-l-green bg-white px-3.5 py-3 text-sm font-medium leading-snug text-ink shadow-(--shadow-sm)"
            >
              {topic}
            </li>
          ))}
        </ul>
      </section>

      {sections.map((block, index) => {
        const imageLeft = index % 2 === 0;

        return (
          <section
            key={block.id}
            id={block.id}
            className={`scroll-mt-24 border-t border-(--line) ${
              imageLeft ? "bg-white/55" : "bg-sand/45"
            }`}
          >
            <div className="section-shell section-pad grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <div
                className={`relative min-w-0 ${imageLeft ? "lg:order-1" : "lg:order-2"}`}
              >
                <MediaFrame
                  src={block.image}
                  alt={block.alt}
                  imageClassName={block.imageClassName}
                  className="aspect-[4/3]"
                  sizes="(max-width: 1024px) 100vw, 600px"
                  accent
                />
              </div>

              <div className={`min-w-0 ${imageLeft ? "lg:order-2" : "lg:order-1"}`}>
                <p className="eyebrow">{block.eyebrow}</p>
                <h2 className="section-title">
                  {block.title}
                </h2>
                <p className="lead mt-4 max-w-xl sm:mt-5">
                  {block.text}
                </p>
                <Link
                  href={block.href}
                  className="btn btn-primary mt-7 sm:mt-8"
                >
                  {block.cta}
                </Link>
              </div>
            </div>
          </section>
        );
      })}

      <section
        id="certificats"
        className="scroll-mt-24 border-t border-(--line) bg-white/55"
      >
        <div className="section-shell section-pad grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="relative min-w-0 lg:order-1">
            <MediaFrame
              src="/images/certificat.jpeg"
              alt="Certificats Ingenio Academia"
              imageClassName="object-[center_38%]"
              className="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 600px"
              accent
            />
          </div>
          <div className="min-w-0 lg:order-2">
            <p className="eyebrow">Certificats</p>
            <h2 className="section-title">
              Attestations et certificats délivrés
            </h2>
            <p className="lead mt-4 max-w-xl sm:mt-5">
              À l’issue des formations et programmes validés, Ingenio Academia
              délivre des attestations et certificats authentifiables.
            </p>
            <Link
              href="/academia/certificats"
              className="btn btn-primary mt-7 sm:mt-8"
            >
              En savoir plus
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Rejoindre une formation"
        primaryHref="/academia/inscription"
        primaryLabel="S’inscrire"
        secondaryHref="/academia/calendrier"
        secondaryLabel="Voir le calendrier"
      />
    </>
  );
}
