import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SmoothMotion } from "@/components/SmoothMotion";
import { site } from "@/data/site";
import "./globals.css";

/*
 * Polices variables (pas de liste `weight`) : un seul fichier couvre toutes
 * les graisses. Demander une partie de l'axe (ex. Syne 600–800) fait servir
 * à Google une URL « /l/font?kit=… » que Turbopack ne sait pas charger
 * (« next/font/google queries have exactly one entry »).
 */
const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

/*
 * L'intro ne se joue qu'une fois par session. Ce script s'exécute avant le
 * premier rendu : si elle a déjà été vue, <html data-intro="skip"> la masque
 * en CSS (aucun flash bleu sur les rechargements suivants).
 */
const introGate = `try{if(sessionStorage.getItem("ingenio-intro-seen")==="1")document.documentElement.dataset.intro="skip"}catch(e){}`;

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.slogan}`,
    template: `%s | ${site.name}`,
  },
  description: site.slogan,
  metadataBase: new URL("https://ingenioconsulting.com"),
  openGraph: {
    title: site.name,
    description: site.slogan,
    locale: "fr_CD",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${body.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGate }} />
      </head>
      <body className="page-shell flex min-h-full flex-col antialiased">
        {/* Header hors du site-frame : évite le tremblement mobile (overflow / compositing) */}
        <Header />
        <SmoothMotion>
          <main className="min-w-0 flex-1">{children}</main>
          <Footer />
        </SmoothMotion>
      </body>
    </html>
  );
}
