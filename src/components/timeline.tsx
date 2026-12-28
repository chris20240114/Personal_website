const items = [
  {
    period: "May–Dec 2026",
    title: "Undergraduate Engineer · UC Berkeley ITS / PATH",
    detail: "Shipped the truck parking platform for New Mexico DOT as part of a $1.94M federally funded freight digital twin.",
  },
  {
    period: "Sep–Dec 2026",
    title: "Undergraduate Research Apprentice · Berkeley SSPI",
    detail: "Proposed five indicators for the Sustainable and Shared-Prosperity Policy Index and audited World Bank data for cross-country coverage and source reliability.",
  },
  {
    period: "Mar–May 2026",
    title: "Technology Manager Intern · Youphoria",
    detail: "Coordinated web and mobile teams and proposed onboarding changes associated with a 10–15% increase in completion rates.",
  },
  {
    period: "Feb–May 2026",
    title: "Full-Stack Engineer · Behn Meyer AgriCare",
    detail: "Designed seven REST endpoints for a retailer loyalty platform and worked with a team of four to six engineers to deploy services on AWS.",
  },
  {
    period: "2025",
    title: "Operational tools and ML pipelines",
    detail: "Worked across internal APIs, PostgreSQL workflows, large records, and fairness-oriented model analysis.",
  },
  {
    period: "2024",
    title: "Research automation and AI agents",
    detail: "Used Python automation and reinforcement learning experiments to support analysis and learning systems.",
  },
  {
    period: "2023",
    title: "Real-user full-stack deployment",
    detail: "Shipped a Django marketplace for a school community and learned from real user feedback.",
  },
];

export function Timeline() {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div className="grid gap-3 rounded-lg border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-white/[0.04] sm:grid-cols-[7rem_1fr]" key={item.title}>
          <p className="font-mono text-sm text-teal-700 dark:text-teal-300">{item.period}</p>
          <div>
            <h3 className="font-semibold text-ink dark:text-zinc-50">{item.title}</h3>
            <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{item.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
