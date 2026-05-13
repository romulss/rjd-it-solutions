import Link from "next/link";
import { ArrowLeft, BarChart2, Brain, CheckCircle2, Database, FileText } from "lucide-react";

const highlights = [
  "Enterprise portfolio management system consolidating pipeline assets, R&D programs, and capital allocation across all therapeutic areas",
  "Automated reporting platform generating regulatory, executive, and board-level reports from a single source of truth",
  "Bi-directional integration with SAP ERP, Oracle Financials, and internal operational systems via REST and SOAP APIs",
  "Real-time financial dashboard tracking budget vs actuals, project burn rates, and milestone-linked spend across 50+ active programs",
  "Operational KPI reporting system aligned with manufacturing, supply chain, and commercial launch timelines",
  "Role-based access control enabling program managers, finance leads, and executives to view relevant data without manual data pulls",
  "Automated variance analysis engine flagging budget deviations above configurable thresholds for immediate stakeholder notification",
  "Historical reporting archive with audit trail supporting regulatory submissions and internal compliance requirements",
];

const tools = [
  { name: "Power BI", desc: "Portfolio & reporting dashboards" },
  { name: "SAP Integration", desc: "ERP financial data pipelines" },
  { name: "Oracle Financials", desc: "Budget & actuals sync" },
  { name: "Azure Data Factory", desc: "ETL & system orchestration" },
  { name: "SQL Server", desc: "Unified data warehouse" },
  { name: "REST / SOAP APIs", desc: "Cross-system connectivity" },
];

const outcomes = [
  { value: "50+", label: "Active programs tracked in real time" },
  { value: "80%", label: "Reduction in manual reporting effort" },
  { value: "6", label: "Enterprise systems integrated" },
];

export default function RegeneronPage() {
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
      <section className="bg-gradient-to-b from-violet-50 to-white px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <span className="mb-4 inline-block rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-medium text-violet-600">
            Case Study
          </span>
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Regeneron Pharmaceuticals
          </h1>
          <p className="mb-8 max-w-2xl text-lg leading-relaxed text-slate-500">
            End-to-end portfolio management and reporting platform that unified Regeneron&apos;s
            financial and operational systems — giving program managers and executives
            a single, trusted view of every active R&D program.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Portfolio Management", "Reporting System", "SAP Integration", "Oracle Financials", "Power BI", "Azure Data Factory"].map((t) => (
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
              <p className="text-3xl font-extrabold text-violet-500">{o.value}</p>
              <p className="mt-1 text-sm text-slate-500">{o.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboards */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-2xl font-bold text-slate-900">Solutions Delivered</h2>
          <div className="grid gap-6 md:grid-cols-2">

            {/* Portfolio Management System */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-violet-100 p-2 text-violet-500">
                  <Database size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-slate-900">Portfolio Management System</h3>
              </div>
              <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-3 text-xs text-slate-400">Active Program Overview</div>
                {[
                  { name: "Dupixent Next-Gen", phase: "Phase III", budget: "88%", status: "On Track" },
                  { name: "REGN-4461", phase: "Phase II", budget: "62%", status: "On Track" },
                  { name: "Itepekimab", phase: "Phase III", budget: "95%", status: "At Risk" },
                  { name: "Odronextamab", phase: "Phase II", budget: "44%", status: "On Track" },
                ].map((p) => (
                  <div key={p.name} className="mb-2 flex items-center gap-3 text-xs">
                    <span className="w-36 font-medium text-slate-700 truncate">{p.name}</span>
                    <span className="w-16 text-slate-400">{p.phase}</span>
                    <div className="flex-1 h-1.5 rounded-full bg-slate-100">
                      <div
                        className={`h-1.5 rounded-full ${p.status === "At Risk" ? "bg-amber-400" : "bg-violet-400"}`}
                        style={{ width: p.budget }}
                      />
                    </div>
                    <span className={`text-xs font-medium ${p.status === "At Risk" ? "text-amber-500" : "text-teal-500"}`}>
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">Centralized system tracking all active R&D programs — phase, budget utilization, milestones, and risk status in one view.</p>
            </div>

            {/* Reporting System */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-violet-100 p-2 text-violet-500">
                  <FileText size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-slate-900">Automated Reporting System</h3>
              </div>
              <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4 text-xs space-y-2">
                <div className="text-slate-400 mb-2">Scheduled Report Queue</div>
                {[
                  { report: "Board Portfolio Review", freq: "Monthly", status: "Generated" },
                  { report: "Budget vs Actuals", freq: "Weekly", status: "Generated" },
                  { report: "Regulatory Submission Pack", freq: "Quarterly", status: "Pending" },
                  { report: "Operational KPI Summary", freq: "Weekly", status: "Generated" },
                ].map((r) => (
                  <div key={r.report} className="flex items-center justify-between rounded bg-slate-50 px-3 py-1.5">
                    <span className="font-medium text-slate-700">{r.report}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">{r.freq}</span>
                      <span className={`font-semibold ${r.status === "Generated" ? "text-teal-500" : "text-amber-500"}`}>
                        {r.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">Automated report generation for board, regulatory, and operational audiences — eliminating manual data assembly.</p>
            </div>

            {/* Financial Integration */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-sky-100 p-2 text-sky-500">
                  <BarChart2 size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-slate-900">Financial Dashboard</h3>
              </div>
              <div className="mb-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-4">
                {[
                  { label: "Total R&D Budget", val: "$3.2B", trend: "↑" },
                  { label: "Actuals YTD", val: "$1.8B", trend: "↑" },
                  { label: "Forecast Variance", val: "+2.1%", trend: "~" },
                  { label: "Programs At Risk", val: "3 / 54", trend: "↓" },
                ].map((k) => (
                  <div key={k.label} className="rounded-lg bg-slate-50 p-3">
                    <p className="text-xs text-slate-400">{k.label}</p>
                    <p className="text-lg font-bold text-violet-600">{k.val}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">Real-time budget vs actuals dashboard pulling live data from SAP ERP and Oracle Financials via Azure Data Factory pipelines.</p>
            </div>

            {/* Systems Integration */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-teal-100 p-2 text-teal-500">
                  <Brain size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-slate-900">Operational Integration Hub</h3>
              </div>
              <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4 text-xs space-y-2">
                <div className="text-slate-400 mb-1">Integration Status</div>
                {[
                  { src: "SAP ERP", type: "REST API", status: "Live" },
                  { src: "Oracle Financials", type: "SOAP API", status: "Live" },
                  { src: "Manufacturing MES", type: "REST API", status: "Live" },
                  { src: "Supply Chain WMS", type: "REST API", status: "Live" },
                  { src: "Clinical CTMS", type: "REST API", status: "Live" },
                  { src: "Regulatory eDMS", type: "REST API", status: "Live" },
                ].map((s) => (
                  <div key={s.src} className="flex items-center justify-between rounded bg-slate-50 px-3 py-1.5">
                    <span className="font-medium text-slate-700">{s.src}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">{s.type}</span>
                      <span className="font-semibold text-teal-500">{s.status}</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500">Six enterprise systems connected through a unified integration layer — eliminating data silos across finance, operations, and clinical.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Deliverables */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-2xl font-bold text-slate-900">Key Deliverables</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {highlights.map((h) => (
              <li key={h} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-5">
                <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0 text-violet-500" strokeWidth={2} />
                <span className="text-sm leading-relaxed text-slate-600">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tech Stack */}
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
      <section className="bg-violet-50 px-6 py-16 text-center">
        <h2 className="mb-4 text-2xl font-bold text-slate-900">Looking for a similar solution?</h2>
        <p className="mb-8 text-slate-500">Let&apos;s discuss how we can build the right tools for your organization.</p>
        <Link
          href="/#contact"
          className="inline-block rounded-lg bg-violet-500 px-8 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-violet-400"
        >
          Get in Touch
        </Link>
      </section>
    </main>
  );
}
