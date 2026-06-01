"use client";

import { useState, useCallback, useEffect } from "react";
import Container from "./ui/Container";
import { IconStar } from "./ui/Icons";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const count = testimonials.length;

  const go = useCallback(
    (i: number) => setActive(((i % count) + count) % count),
    [count],
  );

  // Gentle auto-rotation; pauses are handled by the user clicking a dot.
  useEffect(() => {
    const timer = setInterval(() => setActive((a) => (a + 1) % count), 7000);
    return () => clearInterval(timer);
  }, [count]);

  const current = testimonials[active];

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="text-center">
        <div
          className="flex justify-center gap-1 text-sunset-500"
          role="img"
          aria-label="Rated 5 out of 5 stars"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <IconStar key={i} className="h-6 w-6" />
          ))}
        </div>

        <blockquote
          aria-live="polite"
          className="mx-auto mt-6 max-w-3xl font-display text-2xl font-bold leading-snug text-ink sm:text-3xl"
        >
          &ldquo;{current.quote}&rdquo;
        </blockquote>

        <figcaption className="mt-6">
          <span className="block font-semibold text-harbor">
            {current.author}
          </span>
          <span className="text-sm text-ink/60">{current.role}</span>
        </figcaption>

        {/* Dots */}
        <div className="mt-7 flex justify-center gap-2.5">
          {testimonials.map((t, i) => (
            <button
              key={t.author}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show testimonial ${i + 1} of ${count}`}
              aria-current={i === active}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === active
                  ? "w-7 bg-lagoon-500"
                  : "w-2.5 bg-lagoon-200 hover:bg-lagoon-300"
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
