import Link from "next/link";
import { siteConfig } from "@/lib/content";

interface LogoProps {
  /** "color" for light backgrounds, "light" for dark/teal backgrounds */
  tone?: "color" | "light";
  className?: string;
}

/**
 * Inline SVG logo mark (sun + wave + palm) paired with the wordmark.
 * Inline SVG keeps it crisp at any size and avoids an extra network request.
 */
export default function Logo({ tone = "color", className = "" }: LogoProps) {
  const word = tone === "light" ? "text-white" : "text-harbor";
  const sub = tone === "light" ? "text-white/70" : "text-lagoon-500";

  return (
    <Link
      href="#home"
      aria-label={`${siteConfig.name} — home`}
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <svg
        viewBox="0 0 48 48"
        className="h-10 w-10 shrink-0"
        aria-hidden
        fill="none"
      >
        <circle cx="24" cy="20" r="9" fill="#f5a623" />
        <path
          d="M5 30c4-3 7-3 9.5 0S20 33 24 30s7-3 9.5 0 5.5 3 9.5 0"
          stroke="#1c9097"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M5 36c4-3 7-3 9.5 0S20 39 24 36s7-3 9.5 0 5.5 3 9.5 0"
          stroke="#6fcdd1"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M30 18c3-4 8-4 11-1-3-1-5 0-6 1 3-1 6 1 7 4-3-2-5-1-6 0 1 1 1 4-1 6l-2-9-3-1Z"
          fill="#15737a"
        />
      </svg>
      <span className="leading-none">
        <span
          className={`block font-display text-lg font-extrabold tracking-tight ${word}`}
        >
          Bay Breeze
        </span>
        <span
          className={`block text-[0.6rem] font-semibold uppercase tracking-[0.35em] ${sub}`}
        >
          Media
        </span>
      </span>
    </Link>
  );
}
