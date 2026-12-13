import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable",
};

export default function NotFound() {
  return (
    <section className="section-shell section-pad flex min-h-[60vh] max-w-3xl flex-col items-start justify-center">
      <p className="eyebrow eyebrow--light">Erreur 404</p>
      <h1 className="section-title text-4xl sm:text-5xl">
        Page introuvable
      </h1>
      <p className="mt-4 text-stone">
        La page demandée n’existe pas ou a été déplacée.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Retour à l’accueil
      </Link>
    </section>
  );
}
