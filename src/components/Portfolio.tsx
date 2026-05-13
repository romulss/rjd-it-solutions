import { ArrowRight, BarChart2, Brain, Database } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    slug: "vertex-pharmaceuticals",
    company: "Vertex Pharmaceuticals",
    category: "BI Dashboards · AI Decision Support",
    description:
      "Delivered a suite of Power BI and Tableau financial dashboards alongside AI-powered analytics tools to support strategic planning across Vertex's global operations.",
    tags: ["Power BI", "Tableau", "AI Analytics", "Financial Reporting"],
    icons: [BarChart2, Brain],
    accent: "sky",
  },
  {
    slug: "bristol-myers-squibb",
    company: "Bristol-Myers Squibb",
    category: "Portfolio & Financial Intelligence",
    description:
      "Built integrated portfolio dashboards and AI decision-support tools enabling BMS leadership to evaluate pipeline investments and operational performance in real time.",
    tags: ["Power BI", "Tableau", "Pipeline Analytics", "AI Insights"],
    icons: [BarChart2, Brain],
    accent: "teal",
  },
  {
    slug: "regeneron-pharmaceuticals",
    company: "Regeneron Pharmaceuticals",
    category: "Portfolio Management · Reporting System",
    description:
      "Implemented an enterprise portfolio management and automated reporting system fully integrated with Regeneron's financial and operational platforms — eliminating manual reporting across 50+ active programs.",
    tags: ["Portfolio Management", "Reporting System", "SAP Integration", "Oracle Financials"],
    icons: [Database, BarChart2],
    accent: "violet",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-slate-50 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-sm font-medium text-sky-600">
            Our work
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Portfolio
          </h2>
          <p className="mt-4 text-slate-500">
            Real-world BI and AI solutions delivered to leading biopharmaceutical companies.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/portfolio/${p.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:border-sky-300 hover:shadow-md"
            >
              <div className="mb-5 flex gap-3">
                {p.icons.map((Icon, i) => (
                  <div key={i} className="inline-flex rounded-lg bg-sky-100 p-2.5 text-sky-500">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                ))}
              </div>

              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-sky-500">
                {p.category}
              </p>
              <h3 className="mb-3 text-xl font-bold text-slate-900">{p.company}</h3>
              <p className="mb-6 flex-1 leading-relaxed text-slate-500">{p.description}</p>

              <div className="mb-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 text-sm font-semibold text-sky-500 transition-gap group-hover:gap-3">
                View case study <ArrowRight size={16} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
