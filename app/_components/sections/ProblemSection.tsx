"use client";

import { Badge } from "@/app/_components/ui/Badge";

export function ProblemSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28" style={{ background: "#f8f9ff" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left */}
          <div>
            <Badge color="#ba1a1a">The Real Problem</Badge>
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold leading-tight tracking-tight" style={{ color: "#0d1c2e" }}>
              Breakdowns Happen —<br />
              <span style={{ color: "#532aa8" }}>They shouldn&apos;t create chaos after.</span>
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed" style={{ color: "#494453" }}>
              <p>Most facility teams do not <em>respond</em> when an asset fails — they <em>react</em>.</p>
              <p>A phone call is made. Someone fills a paper form. The repair is completed. And the following week, nobody recollects what went wrong or how long it took. No documentation. No pattern. No learning.</p>
              <p>And when the same asset breaks down three months later, the cycle starts again.</p>
              <p className="font-semibold text-base" style={{ color: "#0d1c2e" }}>
                The actual price of a failure is not the repair. It is everything that happens — or does not happen — after it.
              </p>
            </div>
          </div>

          {/* Right — illustration cards */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "📞", label: "Verbal report", sub: "No record created", bad: true },
              { icon: "📋", label: "Paper form", sub: "Lost within days", bad: true },
              { icon: "🔄", label: "Same failure", sub: "Three months later", bad: true },
              { icon: "✅", label: "FusionEdge", sub: "Every step documented", bad: false },
            ].map(({ icon, label, sub, bad }) => (
              <div
                key={label}
                className="rounded-xl p-5 card-hover"
                style={{
                  background: bad ? "#fff" : "linear-gradient(135deg, #532aa808, #006a6608)",
                  border: bad ? "1px solid #e5eeff" : "1px solid rgba(83,42,168,0.2)",
                }}
              >
                <div className="text-3xl mb-3">{icon}</div>
                <p className="text-sm font-semibold mb-1" style={{ color: bad ? "#0d1c2e" : "#532aa8" }}>{label}</p>
                <p className="text-xs" style={{ color: bad ? "#ba1a1a" : "#006a66" }}>{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
