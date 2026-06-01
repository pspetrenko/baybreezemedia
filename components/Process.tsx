import Image from "next/image";
import Container from "./ui/Container";
import { process } from "@/lib/content";

export default function Process() {
  return (
    <section id="resources" className="bg-sand py-16 sm:py-20">
      <Container>
        <h2 className="text-3xl font-bold text-harbor sm:text-4xl">
          {process.heading}
        </h2>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Steps */}
          <ol className="space-y-7">
            {process.steps.map((s, i) => (
              <li
                key={s.step}
                className={`${i !== process.steps.length - 1 ? "border-b border-lagoon-200/60 pb-7" : ""}`}
              >
                <span className="inline-block rounded-md bg-sunset-500 px-2.5 py-1 text-xs font-bold text-harbor">
                  {s.step}
                </span>
                <h3 className="mt-3 text-xl font-bold text-harbor">
                  {s.title}
                </h3>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ink/70">
                  {s.description}
                </p>
              </li>
            ))}
          </ol>

          {/* Image */}
          <div className="relative h-72 overflow-hidden rounded-xl2 shadow-card sm:h-96 lg:h-[28rem]">
            <Image
              src="/images/team-process.svg"
              alt="A marketing team collaborating around a dashboard"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
