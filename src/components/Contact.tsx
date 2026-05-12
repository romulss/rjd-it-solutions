"use client";

import { Mail } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="bg-white px-6 py-28">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <span className="mb-4 inline-block rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-sm font-medium text-sky-600">
            Reach out
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Get in Touch
          </h2>
          <p className="mt-4 text-slate-500">
            Ready to transform your data? Let&apos;s talk.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm md:p-12">
          <div className="mb-8 flex items-center gap-3 text-slate-500">
            <Mail size={18} className="text-sky-500" />
            <a
              href="mailto:contact@rjditsolutions.com"
              className="text-sm hover:text-slate-900"
            >
              contact@rjditsolutions.com
            </a>
          </div>

          {submitted ? (
            <div className="rounded-xl border border-sky-200 bg-sky-50 p-6 text-center">
              <p className="font-semibold text-slate-900">Message received!</p>
              <p className="mt-1 text-sm text-slate-500">We&apos;ll get back to you within one business day.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-600" htmlFor="name">Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Jane Smith"
                    className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-600" htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-slate-600" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100 resize-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-sky-500 px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-sky-400 self-start"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
