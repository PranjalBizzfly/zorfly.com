import Link from "next/link";

/**
 * Zorfly mark: a rounded mint-teal tile with a white "Z" (as on the app sign-in screen).
 * The tile colour is fixed so the mark is identical in light and dark; the wordmark follows the theme.
 * A hairline highlight and soft teal glow keep the tile crisp on both the white and the near-black canvas.
 */
export function LogoMark({ className = "h-9 w-9 text-lg" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-xl bg-linear-to-br from-brand-400 to-brand-600 font-extrabold leading-none text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.22),0_0_0_1px_rgba(11,42,39,0.18),0_6px_16px_-6px_rgba(38,178,158,0.65)] [text-shadow:0_1px_1px_rgba(6,60,54,0.35)] ${className}`}
    >
      Z
    </span>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Zorfly home">
      <LogoMark />
      <span className={`text-lg font-bold tracking-tight ${dark ? "text-white" : "text-fg"}`}>Zorfly</span>
    </Link>
  );
}
