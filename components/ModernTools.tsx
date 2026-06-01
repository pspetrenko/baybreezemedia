import Image from "next/image";
import Container from "./ui/Container";
import { IconCheck } from "./ui/Icons";
import { tools } from "@/lib/content";

export default function ModernTools() {
  return (
    <section
      id="work"
      className="relative isolate overflow-hidden py-20 sm:py-28"
    >
      {/* Sunset gradient + palm photo, matching the mockup band */}
      <div className="absolute inset-0 -z-20 bg-sunset-gradient" />
      <Image
        src="/images/palm-sunset.svg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-right opacity-90"
      />

      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Copy */}
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold text-harbor sm:text-4xl">
            {tools.heading}
          </h2>
          <div className="mt-5 space-y-4 text-ink/80">
            <p className="leading-relaxed">{tools.paragraphs[0]}</p>
            <p className="leading-relaxed">
              But more importantly,{" "}
              <strong className="font-semibold text-harbor">
                we implement everything for you
              </strong>{" "}
              — so you&apos;re not left with a list of ideas you don&apos;t have
              time to execute.
            </p>
            <p className="leading-relaxed">{tools.paragraphs[2]}</p>
          </div>
        </div>

        {/* Results card */}
        <div className="rounded-xl2 bg-white/95 p-7 shadow-float backdrop-blur sm:p-8">
          <h3 className="text-xl font-bold text-harbor">
            {tools.resultsTitle}
          </h3>
          <ul className="mt-5 space-y-3">
            {tools.results.map((r) => (
              <li
                key={r}
                className="flex items-center gap-3 rounded-lg border border-lagoon-100 bg-lagoon-50/60 px-4 py-3 text-sm font-medium text-ink/85"
              >
                <IconCheck className="h-5 w-5 shrink-0 text-lagoon-500" />
                {r}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-ink/70">
            {tools.resultsFootnote}
          </p>
        </div>
      </Container>
    </section>
  );
}
