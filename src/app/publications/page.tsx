import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Publications" };

export default function PublicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Savoirs"
        title="Publications"
        description="Notes techniques, articles et contributions autour de l’ingénierie durable."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Publications" },
        ]}
      />
      <section className="section-shell section-pad max-w-3xl">
        <div className="card border-dashed px-6 py-12 text-center sm:px-10 sm:py-16">
          <span className="accent-bar mx-auto" aria-hidden />
          <p className="font-display mt-6 text-xl font-semibold text-ink sm:text-2xl">
            Espace publications
          </p>
          <p className="mx-auto mt-3 max-w-md leading-relaxed text-stone">
            Cette section accueillera prochainement les publications techniques
            et institutionnelles d’Ingenio Consulting.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
