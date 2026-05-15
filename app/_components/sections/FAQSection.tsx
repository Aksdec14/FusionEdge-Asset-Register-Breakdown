"use client";

import { useState } from "react";
import { Badge } from "@/app/_components/ui/Badge";
import { FAQS } from "@/app/_data/faqs";

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => setOpen(open === i ? null : i);

  return (
    <section id="faqs" className="py-16 sm:py-20 lg:py-28" style={{ background: "#eff4ff" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-16 xl:gap-24">

          {/* ── Left: sticky heading column ── */}
          <div className="lg:sticky lg:top-24 lg:w-[340px] xl:w-[380px] flex-shrink-0 mb-10 lg:mb-0">
            <Badge color="#532aa8">Support</Badge>
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight leading-tight" style={{ color: "#0d1c2e" }}>
              Got Questions?<br />
              <span style={{ color: "#532aa8" }}>We Have Answers.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "#6b7280" }}>
              Everything you need to know about FusionEdge&apos;s breakdown management. Can&apos;t find what you&apos;re looking for?{" "}
              <a href="#contact" className="font-semibold underline underline-offset-2" style={{ color: "#532aa8" }}>
                Reach out to us.
              </a>
            </p>

            {/* Decorative card */}
            <div className="hidden lg:flex mt-10 flex-col gap-3 rounded-2xl p-5" style={{ background: "#fff", border: "1px solid #dce9ff" }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(83,42,168,0.1)" }}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="#532aa8" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 16c0 1.105-3.582 2-8 2s-8-.895-8-2V8c0-1.105 3.582-2 8-2s8 .895 8 2v8z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold" style={{ color: "#0d1c2e" }}>Still have questions?</p>
                  <p className="text-xs" style={{ color: "#6b7280" }}>Our team typically replies within 2 hours.</p>
                </div>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #532aa8, #6b46c1)" }}
              >
                Contact Support
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* ── Right: accordion column ── */}
          <div className="flex-1 min-w-0 space-y-3">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden transition-all duration-200"
                style={{
                  background: "#fff",
                  border: `1px solid ${open === i ? "rgba(83,42,168,0.25)" : "#dce9ff"}`,
                  boxShadow: open === i ? "0 4px 24px rgba(83,42,168,0.08)" : "none",
                }}
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 text-left"
                >
                  <span className="text-sm font-semibold pr-4 leading-snug" style={{ color: "#0d1c2e" }}>{faq.q}</span>
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                    style={{
                      background: open === i ? "#532aa8" : "#eff4ff",
                      transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                    }}
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke={open === i ? "white" : "#532aa8"} strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </button>
                <div className={`faq-answer ${open === i ? "open" : ""}`}>
                  <div className="px-5 sm:px-6 pb-5 text-sm leading-relaxed" style={{ color: "#494453" }}>
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}

            {/* Mobile-only CTA */}
            <div className="flex lg:hidden mt-6 flex-col gap-3 rounded-2xl p-5" style={{ background: "#fff", border: "1px solid #dce9ff" }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(83,42,168,0.1)" }}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="#532aa8" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 16c0 1.105-3.582 2-8 2s-8-.895-8-2V8c0-1.105 3.582-2 8-2s8 .895 8 2v8z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold" style={{ color: "#0d1c2e" }}>Still have questions?</p>
                  <p className="text-xs" style={{ color: "#6b7280" }}>Our team typically replies within 2 hours.</p>
                </div>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #532aa8, #6b46c1)" }}
              >
                Contact Support
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
