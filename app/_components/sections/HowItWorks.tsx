"use client";

import { Badge } from "@/app/_components/ui/Badge";
import { HOW_IT_WORKS } from "@/app/_data/howItWorks";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-20 lg:py-28" style={{ background: "#eff4ff" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <Badge color="#532aa8">Simple Process</Badge>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: "#0d1c2e" }}>
            How It Works
          </h2>
          <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: "#494453" }}>
            From fault detection to root cause prevention — four steps that close the loop completely.
          </p>
        </div>

        <div className="relative">
          {/* Connector */}
          <div className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-0.5" style={{ background: "linear-gradient(90deg, #532aa8, #6b46c1, #006a66, #00897b)" }} />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={step.step} className="relative">
                <div className="rounded-2xl p-6 h-full card-hover" style={{ background: "#fff", border: "1px solid #dce9ff" }}>
                  {/* Step circle */}
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white mb-5 relative z-10"
                    style={{ background: `linear-gradient(135deg, ${step.color}, ${step.color}cc)`, boxShadow: `0 4px 16px ${step.color}40` }}
                  >
                    {step.step}
                  </div>
                  <h3 className="text-base font-bold mb-2" style={{ color: "#0d1c2e" }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#494453" }}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
