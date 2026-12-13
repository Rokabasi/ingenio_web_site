import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Ressources" };

const resources = [
  {
    title: "Nos domaines",
    href: "/domaines",
    text: "Explorer l’ensemble des expertises Ingenio.",
  },
  {
    title: "Ingenio Academia",
    href: "/academia",
    text: "Formations, stages et certification.",
  },
  {
    title: "Inscription Academia",
    href: "/academia/inscription",
    text: "S’inscrire à une formation ou à un programme de perfectionnement.",
  },
  {
    title: "Demander un devis",
    href: "/contact/devis",
    text: "Lancer une demande d’accompagnement.",
  },
];

export default function RessourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Outils"
        title="Ressources"
        description="Accès rapides aux contenus utiles pour vos projets et formations."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Ressources" },
        ]}
      />
      <section className="section-shell section-pad">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {resources.map((resource) => (
            <Link
              key={resource.href}
              href={resource.href}
              className="card card-hover group flex flex-col p-6 sm:p-7"
            >
              <h2 className="card-title transition-colors group-hover:text-navy-mid">
                {resource.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-stone">{resource.text}</p>
              <span className="link-arrow mt-4 min-h-0 text-xs group-hover:text-crimson">Accéder</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
