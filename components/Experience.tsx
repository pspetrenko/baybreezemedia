import Image from "next/image";
import Container from "./ui/Container";
import { experience } from "@/lib/content";

export default function Experience() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Team photo */}
        <div className="relative h-72 overflow-hidden rounded-xl2 shadow-card sm:h-96">
          <Image
            src="/images/team-strategy.svg"
            alt="Bay Breeze Media team reviewing a marketing strategy together"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Copy */}
        <div>
          <h2 className="text-3xl font-bold text-harbor sm:text-4xl">
            {experience.heading}
          </h2>
          {experience.paragraphs.map((p) => (
            <p key={p} className="mt-4 text-base leading-relaxed text-ink/75">
              {p}
            </p>
          ))}
        </div>
      </Container>

      {/* Trust banner */}
      <Container className="mt-12">
        <div className="grid gap-6 rounded-xl2 border border-lagoon-100 bg-white p-7 shadow-card sm:grid-cols-2 sm:items-center sm:gap-8 lg:grid-cols-4 lg:p-9">
          <h3 className="text-xl font-bold leading-snug text-harbor lg:text-2xl">
            {experience.bannerTitle}
          </h3>
          {experience.stats.map((stat) => (
            <div key={stat.label} className="sm:border-l sm:border-lagoon-100 sm:pl-6">
              <div className="font-display text-2xl font-extrabold text-lagoon-600">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-ink/65">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
