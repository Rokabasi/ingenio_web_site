import Image from "next/image";

type MediaBandProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
};

/** Bandeau image plein largeur pour ancrer le visuel entreprise. */
export function MediaBand({
  src,
  alt,
  className = "",
  imageClassName = "",
}: MediaBandProps) {
  return (
    <div
      className={`media-frame h-48 w-full sm:h-64 lg:h-80 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover object-center ${imageClassName}`}
        sizes="(max-width: 1280px) 100vw, 1280px"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/45 via-navy/10 to-transparent"
        aria-hidden
      />
      <span className="media-frame__accent" aria-hidden />
    </div>
  );
}

type MediaFrameProps = {
  src: string;
  alt: string;
  /** Ratio / taille du cadre, ex. "aspect-[4/3] lg:aspect-[4/5]". */
  className?: string;
  /** Cadrage de la photo, ex. "object-[center_30%]". */
  imageClassName?: string;
  /** Attribut `sizes` adapté à la largeur réelle du cadre dans la grille. */
  sizes?: string;
  /** Liseré bordeaux de la charte en bas à gauche. */
  accent?: boolean;
  /** Léger zoom au survol (cartes cliquables / galeries). */
  zoom?: boolean;
  /** Dégradé bas pour la lisibilité et la profondeur. */
  shade?: boolean;
  priority?: boolean;
};

/**
 * Cadre photo unique du site : ratio maîtrisé, recadrage par photo,
 * ombre et liseré de la charte. Remplace les variantes ad hoc des pages.
 */
export function MediaFrame({
  src,
  alt,
  className = "",
  imageClassName = "",
  sizes = "(max-width: 1024px) 100vw, 50vw",
  accent = false,
  zoom = false,
  shade = false,
  priority = false,
}: MediaFrameProps) {
  const hasSize = /\b(aspect-|h-|min-h-|max-h-)/.test(className);
  const defaultSize = hasSize ? "" : "aspect-[4/3]";

  return (
    <div
      className={`media-frame w-full min-w-0 ${zoom ? "media-zoom" : ""} ${defaultSize} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        preload={priority}
        className={`object-cover object-center ${imageClassName}`}
        sizes={sizes}
      />
      {shade ? (
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-navy-deep/40 via-transparent to-transparent"
          aria-hidden
        />
      ) : null}
      {accent ? <span className="media-frame__accent" aria-hidden /> : null}
    </div>
  );
}
