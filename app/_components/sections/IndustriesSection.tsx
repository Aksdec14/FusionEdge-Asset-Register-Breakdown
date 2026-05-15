"use client";

import { Badge } from "@/app/_components/ui/Badge";
import { INDUSTRIES } from "@/app/_data/industries";

export function IndustriesSection() {
  return (
    <section id="industries" className="py-16 sm:py-20 lg:py-28" style={{ background: "#f8f9ff" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge color="#006a66">Built for Every Sector</Badge>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: "#0d1c2e" }}>
            Designed to Fit Any Industry
          </h2>
          <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: "#494453" }}>
            Wherever asset downtime is costly, FusionEdge delivers operational control.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {INDUSTRIES.map(({ icon, label }) => (
            <div
              key={label}
              className="rounded-xl p-6 text-center card-hover cursor-default"
              style={{ background: "#fff", border: "1px solid #dce9ff" }}
            >
              <div className="text-4xl mb-3">{icon}</div>
              <p className="text-sm font-semibold" style={{ color: "#0d1c2e" }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Trust strip */}
        <div className="mt-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-6" style={{ color: "#7a7484" }}>
            Relied on by facility teams in India and Singapore
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {["ACME Corp", "Globex", "Initech", "Soylent", "Massive Dynamic"].map((name) => (
              <div
                key={name}
                className="rounded-lg px-5 py-2.5 text-sm font-bold transition-all hover:border-purple-200"
                style={{ color: "#7a7484", background: "#fff", border: "1px solid #dce9ff" }}
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
