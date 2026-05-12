import Link from "next/link";
import { ArrowLeft, BarChart2, Brain, CheckCircle2, TrendingUp } from "lucide-react";

const highlights = [
  "Enterprise portfolio dashboard consolidating pipeline asset value, licensing revenue, and R&D investment ROI",
  "Tableau financial intelligence suite for quarterly and annual reporting to executive leadership and board",
  "Power BI integration dashboard unifying data from SAP, Veeva, and internal LIMS systems",
  "AI-powered compound prioritization tool ranking pipeline assets by commercial potential and scientific risk",
  "Predictive analytics model forecasting therapeutic area revenue over 5-year horizons",
  "Automated KPI alerting system notifying stakeholders of threshold breaches in real time",
];

const tools = [
  { name: "Power BI", desc: "Enterprise integration dashboards" },
  { name: "Tableau", desc: "Executive financial reporting" },
  { name: "Azure ML", desc: "Predictive analytics & AI" },
  { name: "SAP Integration", desc: "ERP data pipelines" },
  { name: "Veeva Vault", desc: "Clinical data connectivity" },
  { name: "Snowflake", desc: "Cloud data warehousing" },
];

const outcomes = [
  { value: "$2.1B+", label: "Portfolio value tracked in real time" },
  { value: "40%", label: "Faster quarterly reporting cycles" },
  { value: "12+", label: "Systems integrated into one platform" },
];

export default function BmsPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Back nav */}
      <div className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-900"
          >
            <ArrowLeft size={16} /> Back to Portfolio
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-b from-teal-50 to-white px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <span className="mb-4 inline-block rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-sm font-medium text-teal-600">
            Case Study
          </span>
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Bristol-Myers Squibb
          </h1>
          <p className="mb-8 max-w-2xl text-lg leading-relaxed text-slate-500">
            Portfolio and financial intelligence platform that unified BMS&apos;s fragmented data
            landscape into a single source of truth — powering faster, more confident
            decisions across pipeline, finance, and operations.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Power BI", "Tableau", "Azure ML", "SAP Integration", "Pipeline Analytics", "AI Insights"].map((t) => (
              <span key={t} className="rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="border-y border-slate-100 bg-white px-6 py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-8 text-center">
          {outcomes.map((o) => (
            <div key={o.label}>
              <p className="text-3xl font-extrabold text-teal-500">{o.value}</p>
              <p className="mt-1 text-sm text-slate-500">{o.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard mockups */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-bold text-slate-900">Dashboards Delivered</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {/* Portfolio Dashboard */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-teal-100 p-2 text-teal-500">
                  <TrendingUp size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-slate-900">Portfolio Value Dashboard</h3>
              </div>
              <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-3 flex justify-between text-xs text-slate-400">
                  <span>Asset Value by Therapeutic Area</span><span>Q4 2025</span>
                </div>
                {[{ label: "Oncology", w: "78%", color: "bg-teal-400" }, { label: "Immunology", w: "60%", color: "bg-sky-400" }, { label: "Cardiovascular", w: "45%", color: "bg-violet-400" }, { label: "Hematology", w: "38%", color: "bg-amber-300" }].map((b) => (
                  <div key={b.label} className="mb-2">
                    <div className="mb-1 flex justify-between text-xs text-slate-500">
                      <span>{b.label}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100">
                      <div className={`h-2 rounded-full ${b.color}`} style={{ width: b.w }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">Power BI dashboard consolidating asset NPV, licensing revenue, and R&D ROI across all therapeutic areas.</p>
            </div>

            {/* Financial Reporting */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-teal-100 p-2 text-teal-500">
                  <BarChart2 size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-slate-900">Executive Financial Reporting</h3>
              </div>
              <div className="mb-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-4">
                {[{ label: "Net Revenue", val: "$11.2B", up: true }, { label: "R&D Investment", val: "$4.8B", up: true }, { label: "Operating Margin", val: "31.4%", up: true }, { label: "EPS Growth", val: "+9.2%", up: true }].map((k) => (
                  <div key={k.label} className="rounded-lg bg-slate-50 p-3">
                    <p className="text-xs text-slate-400">{k.label}</p>
                    <p className="text-lg font-bold text-teal-600">{k.val}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">Tableau suite powering quarterly and annual financial reporting for executive leadership and the board.</p>
            </div>

            {/* AI Prioritization */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-violet-100 p-2 text-violet-500">
                  <Brain size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-slate-900">AI Compound Prioritization</h3>
              </div>
              <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4 text-xs space-y-2">
                <div className="text-slate-400 mb-2">Top-ranked pipeline assets</div>
                {[{ name: "BMS-986325", score: 92, area: "Oncology" }, { name: "BMS-986299", score: 87, area: "Immunology" }, { name: "BMS-986179", score: 81, area: "Hematology" }].map((a) => (
                  <div key={a.name} className="flex items-center gap-3">
                    <span className="w-24 font-medium text-slate-700">{a.name}</span>
                    <div className="flex-1 h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-violet-400" style={{ width: `${a.score}%` }} />
                    </div>
                    <span className="text-violet-600 font-semibold">{a.score}</span>
                    <span className="text-slate-400">{a.area}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">Azure ML model ranking pipeline compounds by commercial potential, scientific risk, and strategic fit.</p>
            </div>

            {/* Integration Dashboard */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-sky-100 p-2 text-sky-500">
                  <BarChart2 size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-slate-900">Systems Integration Hub</h3>
              </div>
              <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4 text-xs space-y-2 text-slate-500">
                <div className="text-slate-400 mb-1">Connected data sources</div>
                {[{ src: "SAP ERP", status: "Live", color: "text-teal-500" }, { src: "Veeva Vault", status: "Live", color: "text-teal-500" }, { src: "Internal LIMS", status: "Live", color: "text-teal-500" }, { src: "Snowflake DWH", status: "Live", color: "text-teal-500" }].map((s) => (
                  <div key={s.src} className="flex justify-between items-center rounded bg-slate-50 px-3 py-1.5">
                    <span className="font-medium text-slate-700">{s.src}</span>
                    <span className={`font-semibold ${s.color}`}>{s.status}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">Power BI integration layer unifying SAP, Veeva, and LIMS data into a single governed analytics platform.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-2xl font-bold text-slate-900">Key Deliverables</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {highlights.map((h) => (
              <li key={h} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-5">
                <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0 text-teal-500" strokeWidth={2} />
                <span className="text-sm leading-relaxed text-slate-600">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tech stack */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-2xl font-bold text-slate-900">Technology Stack</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {tools.map((t) => (
              <div key={t.name} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="font-semibold text-slate-900">{t.name}</p>
                <p className="mt-1 text-sm text-slate-500">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-teal-50 px-6 py-16 text-center">
        <h2 className="mb-4 text-2xl font-bold text-slate-900">Looking for a similar solution?</h2>
        <p className="mb-8 text-slate-500">Let&apos;s discuss how we can build the right tools for your organization.</p>
        <Link
          href="/#contact"
          className="inline-block rounded-lg bg-teal-500 px-8 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-teal-400"
        >
          Get in Touch
        </Link>
      </section>
    </main>
  );
}
