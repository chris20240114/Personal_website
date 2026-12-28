import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Recruiter-friendly resume summary and embedded PDF.",
};

export default function ResumePage() {
  return (
    <Container className="py-16 sm:py-24">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Resume"
          title="Chris Shen"
          description="UC Berkeley · B.A. in Applied Mathematics & Computer Science · Expected May 2028 · GPA 3.784/4.00"
        />
        <ButtonLink href={site.resumePath} external variant="primary">
          Download PDF
        </ButtonLink>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {[
          "Built a serverless AWS pipeline that refreshes New Mexico truck parking data every minute.",
          "Raised Qwen’s accuracy from 35.5% to 63.9% across 840 science and general knowledge questions.",
          "Built an encrypted Go client that detects tampering and supports access revocation across a sharing chain.",
        ].map((item) => (
          <div className="rounded-lg border border-zinc-200 bg-white/72 p-5 text-sm leading-6 text-zinc-700 dark:border-zinc-800 dark:bg-white/[0.04] dark:text-zinc-300" key={item}>
            {item}
          </div>
        ))}
      </div>

      <div className="mt-8 overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-soft dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-soft-dark">
        <iframe className="h-[78vh] w-full" src={site.resumePath} title="Embedded resume PDF" />
      </div>
    </Container>
  );
}
