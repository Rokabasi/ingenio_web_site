import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  href?: string;
  priority?: boolean;
  className?: string;
  /** light = logo on dark header/footer (default white plate) */
  variant?: "light" | "dark";
  size?: "header" | "footer";
};

const sizeConfig = {
  header: {
    plate: "px-1.5 py-1 sm:px-2 sm:py-1",
    image: "h-11 w-auto sm:h-[3.25rem]",
  },
  footer: {
    plate: "px-2 py-1.5 sm:px-2.5",
    image: "h-14 w-auto sm:h-16",
  },
} as const;

/* Dimensions intrinsèques de /logo.png (452×247) — évite toute déformation. */
const LOGO_WIDTH = 452;
const LOGO_HEIGHT = 247;

export function BrandLogo({
  href = "/",
  priority = false,
  className = "",
  variant = "light",
  size = "header",
}: BrandLogoProps) {
  const config = sizeConfig[size];
  const plate =
    variant === "light"
      ? "bg-white shadow-[0_2px_10px_rgba(0,0,0,0.18)]"
      : "bg-white border border-(--line)";

  const content = (
    <span
      className={`inline-flex items-center rounded-(--radius) ${config.plate} ${plate} ${className}`}
    >
      <Image
        src="/logo.png"
        alt="Ingenio Consulting"
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        preload={priority}
        sizes="120px"
        className={`object-contain ${config.image}`}
      />
    </span>
  );

  if (!href) return content;
  return (
    <Link
      href={href}
      className="inline-flex shrink-0 rounded-(--radius)"
      aria-label="Ingenio Consulting — Accueil"
    >
      {content}
    </Link>
  );
}
