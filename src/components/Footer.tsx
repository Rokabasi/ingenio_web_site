import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { domains } from "@/data/domains";
import { site } from "@/data/site";

const footerLinks = [
  {
    title: "Navigation",
    links: [
      { label: "Accueil", href: "/" },
      { label: "L'entreprise", href: "/entreprise" },
      { label: "Academia", href: "/academia" },
      { label: "Expertise et domaines", href: "/expertise" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Domaines",
    // Pages domaines : chaque slug a sa page (les ancres /expertise#… n'existent
    // pas pour tous les domaines).
    links: domains.slice(0, 5).map((d) => ({
      label: d.shortTitle,
      href: `/domaines/${d.slug}`,
    })),
  },
  {
    title: "Actions",
    links: [
      { label: "Demander un devis", href: "/contact/devis" },
      { label: "Candidature", href: "/contact/candidature" },
      { label: "S’inscrire à une formation", href: "/academia/inscription" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-auto bg-navy-deep text-sand">
      <div
        className="h-1 w-full bg-gradient-to-r from-crimson via-navy-mid to-green"
        aria-hidden
      />
      <div className="section-shell grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.2fr_2fr] lg:gap-16">
        <div className="min-w-0">
          <BrandLogo size="footer" />
          <p className="mt-5 max-w-sm text-base font-semibold leading-relaxed text-white">
            {site.slogan}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/65">
            Depuis {site.founded}, au service des projets en {site.country}.
          </p>
          <address className="mt-6 space-y-1.5 text-sm not-italic text-white/70">
            <p>{site.address}</p>
            <a
              className="inline-block break-all transition-colors hover:text-white sm:break-normal"
              href={`mailto:${site.email}`}
            >
              {site.email}
            </a>
          </address>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {footerLinks.map((col) => (
            <div key={col.title} className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-crimson-soft">
                {col.title}
              </p>
              <ul className="mt-4 space-y-1">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-1.5 text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Tous droits réservés.
          </p>
          <Link
            href="/contact/devis"
            className="transition-colors hover:text-white"
          >
            Demander un devis
          </Link>
        </div>
      </div>
    </footer>
  );
}
