export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-white to-sky-50 px-6 pt-20 text-center">
      <div className="mx-auto max-w-4xl">
        <span className="mb-6 inline-block rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-sm font-medium text-sky-600">
          Enterprise BI &amp; Integration for Pharma
        </span>
        <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
          Powering Pharma{" "}
          <span className="text-sky-500">Intelligence</span>
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-500">
          RJD IT Solutions builds mission-critical BI applications and seamless
          system integrations for the pharmaceutical industry — turning complex
          data into clear, actionable insight.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#contact"
            className="rounded-lg bg-sky-500 px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-sky-400"
          >
            Get in Touch
          </a>
          <a
            href="#services"
            className="rounded-lg border border-slate-300 px-8 py-3.5 text-base font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900"
          >
            Our Services
          </a>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-3 gap-12 border-t border-slate-200 pt-12 text-center">
        {[
          { value: "5+", label: "Years of expertise" },
          { value: "100%", label: "Pharma-focused" },
          { value: "24/7", label: "System reliability" },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
            <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
