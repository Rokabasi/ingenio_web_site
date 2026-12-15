/**
 * Intro de lancement — reproduction en SVG/CSS de l'animation de marque
 * (vidéo « WhatsApp Video 2026-12-12 ») :
 *   1. fond bleu radial, un point blanc apparaît au centre de l'emblème
 *   2. le point explose et recouvre l'écran en blanc
 *   3. l'anneau bordeaux se trace, puis les graduations
 *   4. le sablier apparaît et fait un tour pendant que « INGENI » se dévoile
 *   5. le toit vert se trace, puis « CONSULTING » et le slogan apparaissent
 *
 * Toute la chorégraphie est en CSS (globals.css, section « Intro ») :
 * elle démarre au premier rendu, sans attendre l'hydratation.
 */

/** Durée de la chorégraphie avant le fondu de sortie (ms). */
export const INTRO_MS = 5900;
/** Durée du fondu de sortie (ms) — garder en phase avec .site-intro.is-leaving. */
export const INTRO_EXIT_MS = 650;
/** Clé sessionStorage : l'intro ne se joue qu'une fois par session. */
export const INTRO_KEY = "ingenio-intro-seen";

/** Centre de l'emblème dans le repère du viewBox. */
const CX = 1608;
const CY = 520;

function tick(angleDeg: number, r1: number, r2: number) {
  const a = (angleDeg * Math.PI) / 180;
  const round = (n: number) => Math.round(n * 10) / 10;
  return {
    x1: round(CX + r1 * Math.cos(a)),
    y1: round(CY + r1 * Math.sin(a)),
    x2: round(CX + r2 * Math.cos(a)),
    y2: round(CY + r2 * Math.sin(a)),
  };
}

const TICKS = [
  ...[0, 90, 180, 270].map((a) => tick(a, 128, 206)),
  ...[45, 135, 225, 315].map((a) => tick(a, 128, 178)),
];

type SiteIntroProps = {
  leaving: boolean;
  onSkip: () => void;
};

export function SiteIntro({ leaving, onSkip }: SiteIntroProps) {
  return (
    <div
      className={`site-intro ${leaving ? "is-leaving" : ""}`}
      aria-hidden={leaving}
    >
      <svg
        className="site-intro__stage"
        viewBox="-40 40 1970 960"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Ingenio Consulting — L'ingénierie au service d'un avenir durable."
      >
        {/* 1–2. Point blanc → flash plein écran */}
        <circle className="si-flash" cx={CX} cy={CY} r={10} fill="#fff" />

        {/* 5. Toit */}
        <polygon
          className="si-roof"
          points="60,432 1288,86 1612,298 1284,108"
          fill="#2f6b1e"
        />

        {/* 3. Graduations (sous l'anneau) */}
        <g className="si-ticks" stroke="#1f2742" strokeWidth={11} strokeLinecap="round">
          {TICKS.map((t, i) => (
            <line key={i} {...t} pathLength={1} style={{ ["--i" as string]: i }} />
          ))}
        </g>

        {/* 3. Anneau */}
        <circle
          className="si-ring"
          cx={CX}
          cy={CY}
          r={123}
          fill="none"
          stroke="#8b0d14"
          strokeWidth={24}
          pathLength={1}
        />

        {/* 4. Sablier */}
        <g className="si-hourglass" fill="#8b0d14">
          <polygon points={`${CX - 48},${CY - 92} ${CX + 48},${CY - 92} ${CX},${CY - 4}`} />
          <polygon points={`${CX - 48},${CY + 92} ${CX + 48},${CY + 92} ${CX},${CY + 4}`} />
        </g>

        {/* 4. INGENI */}
        <text
          className="si-word"
          x={272}
          y={625}
          fontSize={300}
          fontWeight={800}
          fill="#0c3c90"
          textLength={1068}
          lengthAdjust="spacingAndGlyphs"
        >
          INGENI
        </text>

        {/* 5. CONSULTING */}
        <text
          className="si-consulting"
          x={382}
          y={742}
          fontSize={74}
          fontWeight={500}
          fill="#2f6b1e"
          textLength={1062}
          lengthAdjust="spacing"
        >
          CONSULTING
        </text>

        {/* 5. Slogan */}
        <text
          className="si-tagline"
          x={972}
          y={945}
          fontSize={58}
          fontWeight={500}
          fontStyle="italic"
          textAnchor="middle"
        >
          <tspan fill="#0c3c90">L&apos;ingénierie au service d&apos;un </tspan>
          <tspan fill="#2f6b1e">avenir durable.</tspan>
        </text>
      </svg>

      <button type="button" className="site-intro__skip" onClick={onSkip}>
        Passer l&apos;intro
      </button>
    </div>
  );
}
