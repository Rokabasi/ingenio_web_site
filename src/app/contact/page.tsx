import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Entrons en contact"
        description="Une question, un projet ou un besoin d’accompagnement ? Notre équipe vous répond."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Contact" },
        ]}
      />
      <section className="section-pad section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
          <div className="min-w-0 lg:col-start-2 lg:row-start-1">
            <ContactForm intent="contact" />
          </div>
          <aside className="min-w-0 space-y-6 lg:sticky lg:top-28 lg:col-start-1 lg:row-start-1">
            <div>
              <p className="eyebrow">Coordonnées</p>
              <h2 className="section-title">Parlons de votre projet</h2>
              <ul className="mt-6 space-y-3 text-ink/85">
                <li className="leading-relaxed">{site.address}</li>
                <li>
                  <a
                    className="break-all font-medium text-navy hover:text-navy-mid sm:break-normal"
                    href={`mailto:${site.email}`}
                  >
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    className="font-medium text-navy hover:text-navy-mid"
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
            <div className="flex flex-col items-start border-t border-(--line) pt-4">
              <Link
                href="/contact/devis"
                className="link-arrow"
              >
                Demander un devis
              </Link>
              <Link
                href="/contact/candidature"
                className="link-arrow"
              >
                Candidature
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
