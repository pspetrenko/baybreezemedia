import type { ReactElement, SVGProps } from "react";

type Icon = (props: SVGProps<SVGSVGElement>) => ReactElement;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

/* ---------- Service icons ---------- */

export const IconWebDesign: Icon = (props) => (
  <svg {...base} {...props}>
    <rect x="3" y="4" width="18" height="14" rx="2" />
    <path d="M3 9h18M7 13l2 2-2 2M13 17h4" />
  </svg>
);

export const IconSeo: Icon = (props) => (
  <svg {...base} {...props}>
    <circle cx="11" cy="11" r="6" />
    <path d="m20 20-3.5-3.5" />
    <path d="M9 11h4M11 9v4" />
  </svg>
);

export const IconAds: Icon = (props) => (
  <svg {...base} {...props}>
    <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1Z" />
    <path d="M15 8a5 5 0 0 1 0 8M18 5a9 9 0 0 1 0 14" />
  </svg>
);

export const IconReputation: Icon = (props) => (
  <svg {...base} {...props}>
    <path d="M3 20V8m5 12V4m5 16v-7m5 7V9" />
    <path d="m3 8 5-4 5 5 5-4" />
  </svg>
);

export const IconHosting: Icon = (props) => (
  <svg {...base} {...props}>
    <path d="M7 17a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 9.5a3.5 3.5 0 0 1-.5 7H7Z" />
    <path d="M9 20h2m3 0h2" />
  </svg>
);

export const IconGrowth: Icon = (props) => (
  <svg {...base} {...props}>
    <path d="M4 19h16" />
    <path d="m6 15 4-4 3 3 5-6" />
    <path d="M18 8h2v2" />
  </svg>
);

/* ---------- UI icons ---------- */

export const IconCheck: Icon = (props) => (
  <svg {...base} {...props}>
    <path d="m5 12.5 4 4 10-10" />
  </svg>
);

export const IconArrowRight: Icon = (props) => (
  <svg {...base} {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconStar: Icon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    {...props}
  >
    <path d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.9l-5.8 3.05 1.1-6.46-4.69-4.58 6.49-.94L12 2.5Z" />
  </svg>
);

export const IconMenu: Icon = (props) => (
  <svg {...base} {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const IconClose: Icon = (props) => (
  <svg {...base} {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/* ---------- Social icons (brand glyphs) ---------- */

export const IconFacebook: Icon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
  </svg>
);

export const IconInstagram: Icon = (props) => (
  <svg {...base} strokeWidth={1.8} {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

export const IconGoogle: Icon = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden {...props}>
    <path
      fill="#4285F4"
      d="M21.6 12.2c0-.7-.06-1.36-.18-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.24c1.9-1.75 3-4.33 3-7.3Z"
    />
    <path
      fill="#34A853"
      d="M12 22c2.7 0 4.96-.9 6.62-2.43l-3.24-2.5c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.58-4.12H3.06v2.58A10 10 0 0 0 12 22Z"
    />
    <path
      fill="#FBBC05"
      d="M6.42 13.9a6 6 0 0 1 0-3.8V7.52H3.06a10 10 0 0 0 0 8.96l3.36-2.58Z"
    />
    <path
      fill="#EA4335"
      d="M12 5.98c1.47 0 2.78.5 3.82 1.5l2.86-2.86C16.95 2.99 14.7 2 12 2A10 10 0 0 0 3.06 7.52l3.36 2.58C7.2 7.74 9.4 5.98 12 5.98Z"
    />
  </svg>
);

export const socialIcons: Record<string, Icon> = {
  facebook: IconFacebook,
  instagram: IconInstagram,
  google: IconGoogle,
};
