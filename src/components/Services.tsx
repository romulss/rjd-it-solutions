import { BarChart3, GitMerge } from "lucide-react";

const services = [
  {
    icon: BarChart3,
    title: "BI Application Development",
    description:
      "We design and build robust Business Intelligence applications tailored to pharmaceutical workflows — from regulatory reporting dashboards to clinical trial analytics, giving decision-makers real-time visibility into critical data.",
    highlights: ["Custom dashboards", "KPI tracking", "Regulatory reporting", "Data visualization"],
  },
  {
    icon: GitMerge,
    title: "Systems Integration",
    description:
      "We bridge the gaps between your enterprise platforms — ERP, CRM, LIMS, and beyond — creating unified data pipelines that eliminate silos and ensure consistent, accurate information across every department.",
    highlights: ["API development", "ETL pipelines", "Real-time sync", "Legacy modernization"],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-sm font-medium text-sky-600">
            What we do
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Our Services
          </h2>
          <p className="mt-4 text-slate-500">
            Specialized solutions built for the complexity of pharmaceutical operations.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-8 transition-all hover:border-sky-300 hover:shadow-md"
            >
              <div className="mb-6 inline-flex rounded-xl bg-sky-100 p-3 text-sky-500">
                <s.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">{s.title}</h3>
              <p className="mb-6 leading-relaxed text-slate-500">{s.description}</p>
              <ul className="flex flex-wrap gap-2">
                {s.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
