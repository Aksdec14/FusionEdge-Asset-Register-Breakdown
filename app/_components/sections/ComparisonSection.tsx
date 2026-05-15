"use client";

import { Badge } from "@/app/_components/ui/Badge";
import { PrimaryBtn } from "@/app/_components/ui/PrimaryBtn";
import { OutlineBtn } from "@/app/_components/ui/OutlineBtn";
import { COMPARISON } from "@/app/_data/comparison";

export function ComparisonSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28" style={{ background: "#f8f9ff" }}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge color="#532aa8">The FusionEdge Advantage</Badge>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: "#0d1c2e" }}>
            Does Your Team <span style={{ color: "#ba1a1a" }}>React</span> or{" "}
            <span style={{ color: "#532aa8" }}>Respond?</span>
          </h2>
          <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: "#494453" }}>
            Move from chaotic, reactive maintenance to intelligent, responsive facility management.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #dce9ff", boxShadow: "0 8px 40px rgba(83,42,168,0.08)" }}>
          {/* Header */}
          <div className="grid grid-cols-2">
            <div className="px-6 py-4 flex items-center gap-2" style={{ background: "#ba1a1a10", borderBottom: "1px solid #dce9ff" }}>
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-sm font-bold" style={{ color: "#ba1a1a" }}>Without FusionEdge</span>
            </div>
            <div className="px-6 py-4 flex items-center gap-2" style={{ background: "#532aa808", borderBottom: "1px solid #dce9ff", borderLeft: "1px solid #dce9ff" }}>
              <span className="w-2 h-2 rounded-full animate-pulse-dot" style={{ background: "#006a66" }} />
              <span className="text-sm font-bold" style={{ color: "#006a66" }}>With FusionEdge</span>
            </div>
          </div>

          {/* Rows */}
          {COMPARISON.map(({ without, with: withFE }, i) => (
            <div key={i} className="grid grid-cols-2" style={{ borderBottom: i < COMPARISON.length - 1 ? "1px solid #e5eeff" : "none", background: i % 2 === 0 ? "#fff" : "#f8f9ff" }}>
              <div className="px-6 py-4 flex items-start gap-3 text-sm" style={{ color: "#494453", borderRight: "1px solid #e5eeff" }}>
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
                {without}
              </div>
              <div className="px-6 py-4 flex items-start gap-3 text-sm font-medium" style={{ color: "#0d1c2e" }}>
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "#006a66" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {withFE}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <PrimaryBtn href="#demo">Get a Free Demo</PrimaryBtn>
          <OutlineBtn href="#contact">Contact Us</OutlineBtn>
        </div>
      </div>
    </section>
  );
}
