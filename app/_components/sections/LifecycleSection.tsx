"use client";

import { Badge } from "@/app/_components/ui/Badge";
import { LIFECYCLE_STAGES } from "@/app/_data/lifecycleStages";

export function LifecycleSection() {
  return (
    <section id="lifecycle" className="py-16 sm:py-20 lg:py-28" style={{ background: "#eff4ff" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <Badge color="#532aa8">Asset Life Cycle</Badge>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: "#0d1c2e" }}>
            What is the Place of Breakdown<br className="hidden sm:block" />
            <span style={{ color: "#532aa8" }}> in the Asset Life Cycle?</span>
          </h2>
          <p className="mt-4 text-base max-w-2xl mx-auto" style={{ color: "#494453" }}>
            Understanding where failures occur is critical to optimising asset performance. FusionEdge provides the operational intelligence needed to track, manage, and mitigate breakdowns throughout the entire life cycle.
          </p>
        </div>

        {/* Stage grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5" style={{ background: "linear-gradient(90deg, #532aa840, #532aa8, #006a66, #006a6640)" }} />

          {LIFECYCLE_STAGES.map((stage, i) => (
            <div key={stage.num} className="relative">
              {/* Card */}
              <div
                className="relative rounded-2xl p-6 h-full transition-all duration-300"
                style={{
                  background: stage.active ? "linear-gradient(135deg, #532aa8, #6b46c1)" : "#fff",
                  border: stage.active ? "none" : "1px solid #dce9ff",
                  boxShadow: stage.active ? "0 12px 40px rgba(83,42,168,0.3)" : "0 2px 8px rgba(83,42,168,0.05)",
                  zIndex: stage.active ? 10 : 1,
                  transform: stage.active ? "scale(1.04)" : "scale(1)",
                }}
              >
                {stage.active && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[10px] font-bold text-white tracking-widest" style={{ background: "#006a66" }}>
                    FusionEdge Core
                  </div>
                )}
                {/* Step number dot */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mb-4 relative z-10"
                  style={{
                    background: stage.active ? "rgba(255,255,255,0.2)" : "#eff4ff",
                    color: stage.active ? "#fff" : "#532aa8",
                    border: stage.active ? "1px solid rgba(255,255,255,0.3)" : "1px solid #dce9ff",
                  }}
                >
                  {stage.num}
                </div>
                <h3 className="text-base font-bold mb-2" style={{ color: stage.active ? "#fff" : "#0d1c2e" }}>
                  {stage.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: stage.active ? "rgba(255,255,255,0.8)" : "#494453" }}>
                  {stage.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
