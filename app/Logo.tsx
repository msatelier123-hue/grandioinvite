// Shared GrandioInvite emblem — a single hand-built SVG mark reused as the
// header brand mark, the footer mark, the loading-screen hero, the favicon
// source and the og:image accent, so the brand looks identical everywhere
// instead of drifting across raster exports.
//
// The mark: a thin circular seal enclosing an interlaced "G · I" monogram,
// echoing the wax-seal motif already used across the invitation demos.
// It renders in `currentColor` so header/footer/dark contexts can recolor it
// with plain CSS, and accepts an optional fixed `tone` for standalone use
// (favicon, loading screen) where there is no surrounding text color to pick up.

type LogoProps = {
  size?: number;
  tone?: string;
  className?: string;
  title?: string;
};

export function LogoMark({ size = 36, tone, className, title = "GrandioInvite" }: LogoProps) {
  const stroke = tone ?? "currentColor";
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={title}
    >
      <circle cx="32" cy="32" r="29.5" fill="none" stroke={stroke} strokeWidth="1.1" />
      <circle cx="32" cy="32" r="25.5" fill="none" stroke={stroke} strokeWidth="0.6" opacity="0.55" />

      {/* top / bottom seal ornaments */}
      <path d="M32 6.5 L34.1 10 L32 13.5 L29.9 10 Z" fill={stroke} />
      <path d="M32 50.5 L34.1 54 L32 57.5 L29.9 54 Z" fill={stroke} />

      {/* interlaced G · I monogram */}
      <path
        d="M35.5 21.2
           C31.9 18.6 26.4 19.4 23.7 23.4
           C20.9 27.5 21.6 33.4 25.6 36.6
           C29.1 39.4 34 39.1 37.2 36.3"
        fill="none"
        stroke={stroke}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path d="M37.2 27.6 L37.2 36.3 L30.6 36.3" fill="none" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="42.4" y1="21.4" x2="42.4" y2="42.6" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
      <line x1="39.4" y1="21.4" x2="45.4" y2="21.4" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="39.4" y1="42.6" x2="45.4" y2="42.6" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function LogoLockup({ size = 30, tone, className }: LogoProps) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: "0.6em" }}>
      <LogoMark size={size} tone={tone} />
      <span style={{ fontFamily: "var(--serif)", letterSpacing: "0.04em" }}>GrandioInvite</span>
    </span>
  );
}
