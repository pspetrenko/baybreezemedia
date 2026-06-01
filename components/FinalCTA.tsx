import Image from "next/image";
import Container from "./ui/Container";
import Button from "./ui/Button";
import { finalCta } from "@/lib/content";

export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-lagoon-500 py-20 text-center text-white sm:py-24"
    >
      <Image
        src="/images/water-texture.svg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-60"
      />
      <div className="absolute inset-0 -z-10 bg-lagoon-600/40" />

      <Container>
        <h2 className="!text-white text-3xl font-extrabold sm:text-4xl">
          {finalCta.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/85">{finalCta.sub}</p>
        <div className="mt-8">
          <Button href="mailto:hello@baybreezemedia.com" size="lg" withArrow>
            {finalCta.cta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
