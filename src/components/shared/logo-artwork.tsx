import type { ComponentProps } from "react";

const LOGO_COLORS = {
  tile: "#101D35",
  letter: "#F7FAFF",
  penStart: "#1763E9",
  penEnd: "#38BDF8",
} as const;

type LogoArtworkProps = ComponentProps<"svg"> & {
  gradientId: string;
};

/**
 * The extension's icon, from docs/writebetter-icon-dark.svg in the extension repo: a W with a pen stroke and a
 * sparkle on a navy tile. It has no hooks, class names or imports, so the social image can draw it as well.
 */
export function LogoArtwork({ gradientId, ...svgProps }: LogoArtworkProps) {
  return (
    <svg viewBox="20 20 472 472" {...svgProps}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={LOGO_COLORS.penStart} />
          <stop offset="1" stopColor={LOGO_COLORS.penEnd} />
        </linearGradient>
      </defs>
      <rect x="20" y="20" width="472" height="472" rx="112" fill={LOGO_COLORS.tile} />
      <path
        d="M112 145 L170 329 Q176 349 195 349 L219 349 Q237 349 244 331 L286 214 L327 331 Q334 349 353 349 L377 349 Q396 349 403 330 L435 226"
        fill="none"
        stroke={LOGO_COLORS.letter}
        strokeWidth="42"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M282 329 Q315 332 337 289 Q363 237 396 104"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="39"
        strokeLinecap="round"
      />
      <path d="M354 365 H412" fill="none" stroke={LOGO_COLORS.letter} strokeWidth="36" strokeLinecap="round" />
      <path d="M424 55 L441 91 L477 108 L441 126 L424 162 L406 126 L370 108 L406 91 Z" fill={LOGO_COLORS.penEnd} />
    </svg>
  );
}
