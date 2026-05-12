import Link from "next/link";
import { ArrowLeft, BarChart2, Brain, CheckCircle2, Layers } from "lucide-react";

const highlights = [
  "Executive financial dashboard consolidating P&L, R&D spend, and revenue forecasting across all therapeutic areas",
  "Power BI pipeline tracker visualizing clinical trial phase progression and investment allocation",
  "Tableau operational dashboards for supply chain and manufacturing KPIs",
  "AI-driven scenario modelling tool enabling leadership to simulate portfolio investment decisions",
  "Automated weekly reporting reducing manual effort by over 60%",
  "Real-time data integration across ERP, LIMS, and CRM platforms",
];

const tools = [
  { name: "Power BI", desc: "Financial & pipeline dashboards" },
  { name: "Tableau", desc: "Operational analytics" },
  { name: "Azure OpenAI", desc: "AI scenario modelling" },
  { name: "Python", desc: "Data pipelines & ETL" },
  { name: "REST APIs", desc: "Cross-system integration" },
  { name: "SQL Server", desc: "Data warehousing" },
];

const outcomes = [
  { value: "60%", label: "Reduction in manual reporting effort" },
  { value: "4x", label: "Faster executive decision cycles" },
  { value: "Real-time", label: "Cross-platform data visibility" },
];

export default function VertexPage() {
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
      <section className="bg-gradient-to-b from-sky-50 to-white px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <span className="mb-4 inline-block rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-sm font-medium text-sky-600">
            Case Study
          </span>
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Vertex Pharmaceuticals
          </h1>
          <p className="mb-8 max-w-2xl text-lg leading-relaxed text-slate-500">
            BI dashboards and AI decision-support tools that gave Vertex leadership
            a unified, real-time view of financial performance, pipeline health,
            and strategic investment decisions.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Power BI", "Tableau", "AI Analytics", "Financial Reporting", "Systems Integration"].map((t) => (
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
              <p className="text-3xl font-extrabold text-sky-500">{o.value}</p>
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
            {/* Financial Dashboard */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-sky-100 p-2 text-sky-500">
                  <BarChart2 size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-slate-900">Financial Performance Dashboard</h3>
              </div>
              {/* Mockup bars */}
              <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-3 flex justify-between text-xs text-slate-400">
                  <span>Revenue vs R&D Spend</span><span>YTD 2025</span>
                </div>
                {[{ label: "Revenue", w: "85%", color: "bg-sky-400" }, { label: "R&D Spend", w: "55%", color: "bg-teal-400" }, { label: "Operating Cost", w: "42%", color: "bg-slate-300" }].map((b) => (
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
              <p className="text-sm text-slate-500">Built in Power BI — consolidated P&L, R&D allocation, and revenue forecasting across all therapeutic areas.</p>
            </div>

            {/* Pipeline Tracker */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-sky-100 p-2 text-sky-500">
                  <Layers size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-slate-900">Clinical Pipeline Tracker</h3>
              </div>
              <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-3 text-xs text-slate-400">Pipeline Phase Distribution</div>
                {[{ phase: "Phase I", count: 4, w: "40%" }, { phase: "Phase II", count: 6, w: "60%" }, { phase: "Phase III", count: 3, w: "30%" }, { phase: "NDA/BLA", count: 2, w: "20%" }].map((r) => (
                  <div key={r.phase} className="mb-2 flex items-center gap-3">
                    <span className="w-16 text-right text-xs text-slate-500">{r.phase}</span>
                    <div className="flex-1 h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-sky-400" style={{ width: r.w }} />
                    </div>
                    <span className="text-xs text-slate-400">{r.count}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">Power BI tracker visualizing phase progression, investment per compound, and trial timelines.</p>
            </div>

            {/* Tableau Ops */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-teal-100 p-2 text-teal-500">
                  <BarChart2 size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-slate-900">Operational KPI Dashboard</h3>
              </div>
              <div className="mb-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-4">
                {[{ label: "On-Time Delivery", val: "97.2%", up: true }, { label: "Batch Yield", val: "94.8%", up: true }, { label: "Supply Deviation", val: "1.3%", up: false }, { label: "Inventory Turn", val: "8.4x", up: true }].map((k) => (
                  <div key={k.label} className="rounded-lg bg-slate-50 p-3">
                    <p className="text-xs text-slate-400">{k.label}</p>
                    <p className={`text-lg font-bold ${k.up ? "text-teal-500" : "text-rose-400"}`}>{k.val}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">Tableau dashboard covering supply chain, manufacturing yield, and logistics KPIs.</p>
            </div>

            {/* AI Tool */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-violet-100 p-2 text-violet-500">
                  <Brain size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-slate-900">AI Portfolio Decision Tool</h3>
              </div>
              <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-500 space-y-2">
                <div className="rounded bg-violet-50 px-3 py-2 text-violet-700 font-medium">Scenario: Increase Phase II investment by 15%</div>
                <div className="flex justify-between"><span>Projected IRR</span><span className="font-semibold text-slate-800">18.4%</span></div>
                <div className="flex justify-between"><span>Risk-adjusted NPV</span><span className="font-semibold text-slate-800">$2.3B</span></div>
                <div className="flex justify-between"><span>Time-to-market impact</span><span className="font-semibold text-teal-600">−4 months</span></div>
              </div>
              <p className="text-sm text-slate-500">Azure OpenAI–powered scenario engine enabling leadership to simulate portfolio investment decisions and compare outcomes.</p>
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
                <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0 text-sky-500" strokeWidth={2} />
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
      <section className="bg-sky-50 px-6 py-16 text-center">
        <h2 className="mb-4 text-2xl font-bold text-slate-900">Looking for a similar solution?</h2>
        <p className="mb-8 text-slate-500">Let&apos;s discuss how we can build the right tools for your organization.</p>
        <Link
          href="/#contact"
          className="inline-block rounded-lg bg-sky-500 px-8 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-sky-400"
        >
          Get in Touch
        </Link>
      </section>
    </main>
  );
}
