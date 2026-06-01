import Image from "next/image";
import Container from "./ui/Container";
import { IconCheck } from "./ui/Icons";
import { about } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Image */}
        <div className="relative h-64 overflow-hidden rounded-xl2 shadow-card sm:h-80 lg:h-[26rem]">
          <Image
            src="/images/beach-path.svg"
            alt="Palm-lined boardwalk leading to a Gulf Coast beach"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Copy + call card */}
        <div>
          <h2 className="text-3xl font-bold text-harbor sm:text-4xl">
            {about.heading}
          </h2>
          {about.paragraphs.map((p) => (
            <p key={p} className="mt-4 text-base leading-relaxed text-ink/75">
              {p}
            </p>
          ))}

          <div className="mt-8 overflow-hidden rounded-xl2 border border-lagoon-100 shadow-card">
            <div className="bg-lagoon-700 px-6 py-4">
              <h3 className="!text-white text-lg font-bold">
                {about.callCard.title}
              </h3>
            </div>
            <div className="space-y-3 px-6 py-5">
              <ul className="space-y-3">
                {about.callCard.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-ink/80">
                    <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-lagoon-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-1 font-display text-lg font-bold text-harbor">
                {about.callCard.footnote}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
