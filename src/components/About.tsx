import { ShieldCheck, Zap, Users } from "lucide-react";

const values = [
  { icon: ShieldCheck, title: "Domain expertise", body: "Deep understanding of pharmaceutical compliance, data governance, and industry-specific challenges." },
  { icon: Zap, title: "Rapid delivery", body: "Agile processes that ship production-ready solutions on time without compromising quality." },
  { icon: Users, title: "Long-term partnership", body: "We embed with your team, learn your systems, and grow alongside your business." },
];

export default function About() {
  return (
    <section id="about" className="bg-sky-50 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="mb-4 inline-block rounded-full border border-sky-200 bg-white px-4 py-1.5 text-sm font-medium text-sky-600">
              Who we are
            </span>
            <h2 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              About RJD IT Solutions
            </h2>
            <p className="mb-4 leading-relaxed text-slate-600">
              RJD IT Solutions is a specialized technology partner serving the pharmaceutical
              industry. We focus exclusively on two things: building powerful BI applications
              and creating seamless integrations between enterprise systems.
            </p>
            <p className="leading-relaxed text-slate-600">
              Our team combines deep technical expertise with genuine understanding of how
              pharmaceutical organizations operate — from R&amp;D pipelines to supply chain
              logistics. We don&apos;t deliver generic software; we deliver solutions engineered
              for your exact environment.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {values.map((v) => (
              <div key={v.title} className="flex gap-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex-shrink-0">
                  <div className="inline-flex rounded-lg bg-sky-100 p-2.5 text-sky-500">
                    <v.icon size={22} strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-slate-900">{v.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-500">{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
