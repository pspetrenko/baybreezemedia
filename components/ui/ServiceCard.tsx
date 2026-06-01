import Link from "next/link";
import type { Service } from "@/lib/content";
import { IconArrowRight } from "./Icons";

interface ServiceCardProps {
  service: Service;
}

/** Clean service card. The "featured" variant inverts to deep teal (matches mockup). */
export default function ServiceCard({ service }: ServiceCardProps) {
  const { title, description, icon: Icon, featured } = service;

  return (
    <article
      className={`group flex h-full flex-col rounded-xl2 p-7 transition-all duration-300 hover:-translate-y-1 ${
        featured
          ? "bg-harbor text-white shadow-float"
          : "bg-lagoon-50 text-ink shadow-card hover:bg-white hover:shadow-card-hover"
      }`}
    >
      <span
        className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl ${
          featured ? "bg-white/15 text-white" : "bg-white text-lagoon-600 shadow-sm"
        }`}
      >
        <Icon className="h-6 w-6" />
      </span>

      <h3
        className={`text-lg font-bold ${featured ? "!text-white" : "text-harbor"}`}
      >
        {title}
      </h3>

      <p
        className={`mt-2 flex-1 text-sm leading-relaxed ${
          featured ? "text-white/80" : "text-ink/70"
        }`}
      >
        {description}
      </p>

      <Link
        href="#contact"
        className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
          featured
            ? "text-sunset-400 hover:text-sunset-500"
            : "text-lagoon-600 hover:text-harbor"
        }`}
      >
        View Details
        <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        <span className="sr-only"> about {title}</span>
      </Link>
    </article>
  );
}
