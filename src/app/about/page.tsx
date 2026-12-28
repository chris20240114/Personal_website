import type { Metadata } from "next";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { Timeline } from "@/components/timeline";
import { skillGroups } from "@/content/skills";

export const metadata: Metadata = {
  title: "About",
  description: "Background, technical interests, teaching experience, and personal interests.",
};

export default function AboutPage() {
  return (
    <Container className="py-16 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="About"
            title="I like building the parts of software that make products dependable."
            description="UC Berkeley · Applied Mathematics and Computer Science · Class of 2028"
          />
        </div>
        <div className="space-y-6 text-base leading-8 text-zinc-600 dark:text-zinc-300">
          <p>
            At Berkeley PATH, I worked on a deceptively simple question. How many truck parking spaces are available right now? A camera can move or stop reporting, so I built a viewer that let us spot those problems before evaluating forecasts.
          </p>
          <p>
            I ran into a similar problem while studying public policy data at Berkeley. A gap in the World Bank series looked like a backend issue. I checked the source and found a publication gap that explained the missing 2001 values.
          </p>
          <p>
            Teaching and tutoring are also part of how I think. Explaining a concept forces me to make the structure visible, and that carries into how I write documentation, design APIs, and communicate project tradeoffs.
          </p>
          <p>
            Away from code, I like interests that reward patience and pattern recognition: chess, football, and violin. They keep showing up in the way I approach engineering: practice the fundamentals, read the position, and keep tempo.
          </p>
        </div>
      </div>

      <section className="mt-16">
        <SectionHeading eyebrow="Technical interests" title="Where I keep going deeper" />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div className="rounded-lg border border-zinc-200 bg-white/72 p-5 dark:border-zinc-800 dark:bg-white/[0.04]" key={group.label}>
              <h2 className="font-semibold text-ink dark:text-zinc-50">{group.label}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span className="rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="Path" title="A practical engineering arc" />
        <div className="mt-8">
          <Timeline />
        </div>
      </section>
    </Container>
  );
}
