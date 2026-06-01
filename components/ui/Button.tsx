import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrowRight } from "./Icons";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-sunset-500 text-harbor hover:bg-sunset-400 shadow-card hover:shadow-card-hover",
  secondary:
    "bg-white text-harbor hover:bg-sand border border-lagoon-100 shadow-card hover:shadow-card-hover",
  ghost:
    "bg-transparent text-harbor hover:text-lagoon-600",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

/**
 * Primary call-to-action element. Rendered as a Next.js Link so internal
 * anchors stay client-side and external links still work.
 */
export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  className = "",
}: ButtonProps) {
  const isExternal = href.startsWith("http");

  return (
    <Link
      href={href}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={`group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 will-change-transform hover:-translate-y-0.5 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      {withArrow && (
        <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </Link>
  );
}
