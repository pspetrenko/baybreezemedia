import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

/** Reusable section title block used by most sections for visual rhythm. */
export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div
      className={`${isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"} ${className}`}
    >
      <h2
        className={`text-3xl font-bold sm:text-4xl ${tone === "light" ? "!text-white" : "text-harbor"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base sm:text-lg ${tone === "light" ? "text-white/80" : "text-ink/70"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
