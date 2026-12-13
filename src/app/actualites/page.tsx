import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Actualités" };

export default function ActualitesPage() {
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Actualités"
        description="Vie de l’entreprise, missions, formations et publications à venir."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Actualités" },
        ]}
      />
      <section className="section-shell section-pad max-w-3xl">
        <div className="card border-dashed px-6 py-12 text-center sm:px-10 sm:py-16">
          <span className="accent-bar mx-auto" aria-hidden />
          <p className="font-display mt-6 text-xl font-semibold text-ink sm:text-2xl">
            Bientôt disponible
          </p>
          <p className="mx-auto mt-3 max-w-md leading-relaxed text-stone">
            Les actualités d’Ingenio Consulting seront publiées ici au fur et à
            mesure des missions, événements et annonces.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
