import Image from "next/image";
import Container from "./ui/Container";
import Button from "./ui/Button";
import Wave from "./ui/Wave";
import { IconStar } from "./ui/Icons";
import { hero } from "@/lib/content";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-harbor pt-[72px] text-white"
    >
      {/* Background image (LCP). priority so it loads immediately. */}
      <Image
        src="/images/hero-coast.svg"
        alt="Aerial view of the Gulf Coast shoreline near Sarasota at sunset"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />
      {/* Readability gradient over the photo */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-harbor/90 via-harbor/55 to-transparent" />

      <Container className="relative pb-28 pt-16 sm:pb-32 sm:pt-24">
        <div className="max-w-xl animate-fade-up">
          <h1 className="!text-white text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
            {hero.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
            {hero.body}
          </p>

          <p className="mt-7 text-sm font-semibold text-white">
            {hero.eyebrow}
          </p>

          <div className="mt-5">
            <Button href={hero.primaryCta.href} size="lg" withArrow>
              {hero.primaryCta.label}
            </Button>
          </div>

          <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/90">
            {hero.badges.map((badge, i) => (
              <li key={badge} className="flex items-center gap-2">
                {i === 0 && (
                  <IconStar className="h-4 w-4 text-sunset-400" />
                )}
                {badge}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* Shoreline wave divider into the next section */}
      <Wave className="absolute inset-x-0 bottom-0 h-16 w-full sm:h-24" />
    </section>
  );
}
